/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Test, TestingModule } from '@nestjs/testing';
import { RecoveryPhoneService } from './recovery-phone.service';
import { OtpManager } from '@fxa/shared/otp';
import { SmsManager } from './sms.manager';
import { RecoveryPhoneConfig } from './recovery-phone.service.config';
import { RecoveryPhoneManager } from './recovery-phone.manager';
import {
  RecoveryNumberNotExistsError,
  RecoveryNumberNotSupportedError,
  RecoveryPhoneNotEnabled,
  RecoveryPhoneRegistrationLimitReached,
} from './recovery-phone.errors';
import { LOGGER_PROVIDER } from '@fxa/shared/log';
import { StatsDService } from '@fxa/shared/metrics/statsd';
import { MessageStatus } from 'twilio/lib/rest/api/v2010/account/message';
import { TwilioConfig } from './twilio.config';
import { getExpectedTwilioSignature } from 'twilio/lib/webhooks/webhooks';
import { SegmentedMessage } from 'sms-segments-calculator';
import {
  createNewFxaKeyPair,
  createRandomFxaMessage,
  signFxaMessage,
} from './util';

describe('RecoveryPhoneService', () => {
  const phoneNumber = '+15005551234';
  const uid = '0123456789abcdef0123456789abcdef';
  const code = '000000';

  const mockLogger = {
    error: jest.fn(),
    warn: jest.fn(),
    log: jest.fn(),
  };

  const mockMetrics = {
    gauge: jest.fn(),
    increment: jest.fn(),
  };

  const mockSmsManager = {
    sendSMS: jest.fn(),
    phoneNumberLookup: jest.fn(),
    messageStatus: jest.fn(),
    checkMessageSegments: jest.fn(),
  };

  const mockRecoveryPhoneManager = {
    storeUnconfirmed: jest.fn(),
    getUnconfirmed: jest.fn(),
    registerPhoneNumber: jest.fn(),
    removePhoneNumber: jest.fn(),
    getConfirmedPhoneNumber: jest.fn(),
    hasRecoveryCodes: jest.fn(),
    removeCode: jest.fn(),
    getCountByPhoneNumber: jest.fn(),
    changePhoneNumber: jest.fn(),
  };

  const mockOtpManager = {
    generateCode: jest.fn(),
  };

  const mockRecoveryPhoneConfig: RecoveryPhoneConfig = {
    enabled: true,
    allowedRegions: ['US'],
    maxRegistrationsPerNumber: 5,
    sms: {
      validNumberPrefixes: ['+1'],
      validCountryCodes: ['US', 'CA'],
      smsPumpingRiskThreshold: 75,
    },
  } satisfies RecoveryPhoneConfig;

  const mockAccountSid = 'AC00000000000000000000000000000000';
  const mockAuthToken = '00000000000000000000000000000000';
  const mockValidateWebhookCalls = true;
  const mockWebhookUrl =
    'https://accounts.firefox.com/v1/recovery_phone/message_status';

  const mockKeys = createNewFxaKeyPair();

  const mockTwilioConfig: TwilioConfig = {
    credentialMode: 'default',
    accountSid: mockAccountSid,
    authToken: undefined,
    webhookUrl: mockWebhookUrl,
    validateWebhookCalls: mockValidateWebhookCalls,
    fxaPublicKey: mockKeys.publicKey,
    fxaPrivateKey: mockKeys.privateKey,
  } satisfies TwilioConfig;

  const mockGetFormattedMessage = async (code: string) => {
    return {
      msg: `${code} is your Mozilla verification code. Expires in 5 minutes.`,
      shortMsg: `Mozilla verification code: ${code}`,
      failsafeMsg: `Mozilla: ${code}`,
    };
  };

  const mockError = new Error('BOOM');

  let service: RecoveryPhoneService;

  beforeEach(async () => {
    mockTwilioConfig.credentialMode = 'default';
    mockSmsManager.sendSMS.mockReturnValue({ status: 'success' });
    mockSmsManager.phoneNumberLookup.mockReturnValue({ countryCode: 'US' });
    mockSmsManager.checkMessageSegments.mockImplementation((msg: string) => {
      const sm = new SegmentedMessage(msg);
      return {
        overLimit: sm.segmentsCount > 1,
        segmentedMessage: sm,
      };
    });
    mockRecoveryPhoneManager.hasRecoveryCodes.mockResolvedValue(true);

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        { provide: SmsManager, useValue: mockSmsManager },
        { provide: RecoveryPhoneManager, useValue: mockRecoveryPhoneManager },
        { provide: OtpManager, useValue: mockOtpManager },
        {
          provide: RecoveryPhoneConfig,
          useValue: mockRecoveryPhoneConfig,
        },
        {
          provide: TwilioConfig,
          useValue: mockTwilioConfig,
        },
        {
          provide: LOGGER_PROVIDER,
          useValue: mockLogger,
        },
        {
          provide: StatsDService,
          useValue: mockMetrics,
        },
        RecoveryPhoneService,
      ],
    }).compile();
    service = module.get<RecoveryPhoneService>(RecoveryPhoneService);
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('Should be injectable', () => {
    expect(service).toBeDefined();
    expect(service).toBeInstanceOf(RecoveryPhoneService);
  });

  it('Should setup a phone number', async () => {
    mockOtpManager.generateCode.mockReturnValue(code);

    const result = await service.setupPhoneNumber(
      uid,
      phoneNumber,
      mockGetFormattedMessage
    );

    expect(result).toBeTruthy();
    expect(mockOtpManager.generateCode).toHaveBeenCalled();
    expect(mockSmsManager.sendSMS).toHaveBeenCalledWith({
      to: phoneNumber,
      body: (await mockGetFormattedMessage(code)).msg,
      statusCallback: expect.stringContaining(mockWebhookUrl),
    });
    expect(mockRecoveryPhoneManager.storeUnconfirmed).toHaveBeenCalledWith(
      uid,
      code,
      phoneNumber,
      true
    );
    // Storing overwrites the previous record, so no wipe is needed.
    expect(mockRecoveryPhoneManager.removeCode).not.toHaveBeenCalled();
  });

  it('handles message template when provided to set up phone number', async () => {
    mockOtpManager.generateCode.mockReturnValue(code);

    const result = await service.setupPhoneNumber(
      uid,
      phoneNumber,
      mockGetFormattedMessage
    );

    expect(result).toBeTruthy();
    expect(mockOtpManager.generateCode).toHaveBeenCalled();
    expect(mockSmsManager.sendSMS).toHaveBeenCalledWith({
      to: phoneNumber,
      body: (await mockGetFormattedMessage(code)).msg,
      statusCallback: expect.stringContaining(mockWebhookUrl),
    });
    expect(mockRecoveryPhoneManager.storeUnconfirmed).toHaveBeenCalledWith(
      uid,
      code,
      phoneNumber,
      true
    );
  });

  it('Will reject a phone number that is not part of launch', async () => {
    const to = '+490005551234'; // Germany
    await expect(
      service.setupPhoneNumber(uid, to, mockGetFormattedMessage)
    ).rejects.toEqual(new RecoveryNumberNotSupportedError(to));
  });

  it('Will reject a phone number if it has an invalid country code.', async () => {
    const to = '+12465551234'; // Barbados
    mockSmsManager.phoneNumberLookup.mockReturnValueOnce({ countryCode: 'BB' });
    await expect(
      service.setupPhoneNumber(uid, to, mockGetFormattedMessage)
    ).rejects.toEqual(new RecoveryNumberNotSupportedError(to));

    expect(mockSmsManager.phoneNumberLookup).toHaveBeenCalledTimes(1);
    expect(mockSmsManager.phoneNumberLookup).toHaveBeenCalledWith(to, '');
  });

  it('Will skip the country code lookup in test credential mode', async () => {
    mockTwilioConfig.credentialMode = 'test';
    mockOtpManager.generateCode.mockReturnValue(code);
    mockSmsManager.phoneNumberLookup.mockRejectedValue(
      new Error('Twilio 20429: Too many requests')
    );

    const result = await service.setupPhoneNumber(
      uid,
      phoneNumber,
      mockGetFormattedMessage
    );

    expect(result).toBe(true);
    expect(mockSmsManager.phoneNumberLookup).not.toHaveBeenCalled();
    expect(mockSmsManager.sendSMS).toHaveBeenCalledTimes(1);
  });

  it('Will reject a phone number if it has been used for too many accounts', async () => {
    mockRecoveryPhoneManager.getCountByPhoneNumber.mockReturnValue(5);

    await expect(
      service.setupPhoneNumber(uid, phoneNumber, mockGetFormattedMessage)
    ).rejects.toEqual(new RecoveryPhoneRegistrationLimitReached(phoneNumber));
  });

  it('Throws error during send sms', async () => {
    mockSmsManager.sendSMS.mockRejectedValueOnce(mockError);
    await expect(
      service.setupPhoneNumber(uid, phoneNumber, mockGetFormattedMessage)
    ).rejects.toEqual(mockError);
  });

  it('Throws error during otp code creation', async () => {
    mockOtpManager.generateCode.mockRejectedValueOnce(mockError);
    await expect(
      service.setupPhoneNumber(uid, phoneNumber, mockGetFormattedMessage)
    ).rejects.toEqual(mockError);
  });

  it('throws error during storing of unconfirmed number', async () => {
    mockRecoveryPhoneManager.storeUnconfirmed.mockRejectedValueOnce(mockError);
    await expect(
      service.setupPhoneNumber(uid, phoneNumber, mockGetFormattedMessage)
    ).rejects.toEqual(mockError);
  });

  describe('has confirmed code', () => {
    it('can determine confirmed phone number exists', async () => {
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockReturnValueOnce({
        phoneNumber,
      });

      const result = await service.hasConfirmed(uid);

      expect(result.exists).toBeTruthy();
      expect(result.phoneNumber).toEqual(phoneNumber);
      expect(
        mockRecoveryPhoneManager.getConfirmedPhoneNumber
      ).toHaveBeenCalledWith(uid);
    });

    it('returns the national format when one is stored', async () => {
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockReturnValueOnce({
        phoneNumber,
        nationalFormat: '(500) 555-1234',
      });

      const result = await service.hasConfirmed(uid);

      expect(result.nationalFormat).toEqual('(500) 555-1234');
    });

    it('can determine confirmed phone number does not exist', async () => {
      const mockError = new RecoveryNumberNotExistsError(uid);
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockRejectedValueOnce(
        mockError
      );

      const result = await service.hasConfirmed(uid);

      expect(result.exists).toEqual(false);
      expect(result.phoneNumber).toBeUndefined();
      expect(
        mockRecoveryPhoneManager.getConfirmedPhoneNumber
      ).toHaveBeenCalledWith(uid);
    });

    it('can propagate unexpected error', () => {
      const mockError = new Error(uid);
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockRejectedValueOnce(
        mockError
      );

      expect(service.hasConfirmed(uid)).rejects.toEqual(mockError);
    });
  });

  describe('has confirmed masked', () => {
    it('returns only the last 4 digits of the phone number', async () => {
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockResolvedValueOnce({
        phoneNumber,
      });

      const result = await service.hasConfirmedMasked(uid);

      expect(result).toStrictEqual({
        exists: true,
        phoneNumber: '1234',
        nationalFormat: undefined,
      });
    });

    it('strips the national format down to the last 4 digits', async () => {
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockResolvedValueOnce({
        phoneNumber,
        nationalFormat: '(500) 555-1234',
      });

      const result = await service.hasConfirmedMasked(uid);

      expect(result).toStrictEqual({
        exists: true,
        phoneNumber: '1234',
        nationalFormat: '1234',
      });
    });

    it('keeps the separators when keepFormatting is set', async () => {
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockResolvedValueOnce({
        phoneNumber,
        nationalFormat: '(500) 555-1234',
      });

      const result = await service.hasConfirmedMasked(uid, {
        keepFormatting: true,
      });

      expect(result).toStrictEqual({
        exists: true,
        phoneNumber: '•••••••1234',
        nationalFormat: '(•••) •••-1234',
      });
    });

    // keepFormatting must never widen disclosure beyond the last 4 digits.
    it.each([{ keepFormatting: false }, { keepFormatting: true }])(
      'never returns a dialable number with keepFormatting $keepFormatting',
      async (opts) => {
        mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockResolvedValueOnce({
          phoneNumber,
          nationalFormat: '(500) 555-1234',
        });

        const result = await service.hasConfirmedMasked(uid, opts);

        expect(result.phoneNumber).not.toContain('500');
        expect(result.nationalFormat).not.toContain('500');
      }
    );

    it('returns exists false when no phone number is confirmed', async () => {
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockRejectedValueOnce(
        new RecoveryNumberNotExistsError(uid)
      );

      const result = await service.hasConfirmedMasked(uid);

      expect(result).toStrictEqual({ exists: false });
    });

    it('can propagate unexpected error', async () => {
      const mockError = new Error(uid);
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockRejectedValueOnce(
        mockError
      );

      await expect(service.hasConfirmedMasked(uid)).rejects.toEqual(mockError);
    });
  });

  describe('confirm setup code', () => {
    it('can confirm valid sms code used for setup', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockReturnValue({
        isSetup: true,
      });
      mockRecoveryPhoneManager.registerPhoneNumber.mockReturnValue(true);

      const result = await service.confirmSetupCode(uid, code);

      expect(result).toBeTruthy();
      expect(mockRecoveryPhoneManager.getUnconfirmed).toHaveBeenCalledWith(
        uid,
        code
      );
    });

    it('can handle smsPumpingRisk score throwing PhoneNumberNotSupported error', async () => {
      const phoneNumber = '+15005550000';
      const smsPumpingRisk = 95;

      mockRecoveryPhoneManager.getUnconfirmed.mockReturnValueOnce({
        isSetup: true,
        phoneNumber,
      });
      mockSmsManager.phoneNumberLookup.mockReturnValueOnce({
        phoneNumber,
        smsPumpingRisk,
      });

      const promise = service.confirmSetupCode(uid, code);
      await expect(promise).rejects.toThrow(/Phone number not supported.*/);
      expect(mockMetrics.gauge).toHaveBeenCalledWith(
        'sim_pumping_risk',
        smsPumpingRisk
      );
      expect(mockMetrics.increment).toHaveBeenCalledWith(
        'sim_pumping_risk.denied'
      );
      expect(mockLogger.error).toHaveBeenCalledWith(
        'RecoveryPhoneService.smsPumpingRisk',
        {
          phoneNumber,
          smsPumpingRisk,
        }
      );
    });

    it('rejects phone number that has been used for too many accounts', async () => {
      const phoneNumber = '+15005550000';
      mockRecoveryPhoneManager.getUnconfirmed.mockReturnValue({
        isSetup: true,
        phoneNumber,
      });
      mockRecoveryPhoneManager.getCountByPhoneNumber.mockResolvedValue(5);

      await expect(service.confirmSetupCode(uid, code)).rejects.toThrow(
        new RecoveryPhoneRegistrationLimitReached(phoneNumber)
      );
    });

    it('can handle failed lookup by throwing PhoneNumberNotSupported error', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockReturnValue({
        isSetup: true,
      });
      mockSmsManager.phoneNumberLookup.mockRejectedValueOnce(new Error('BOOM'));

      const promise = service.confirmSetupCode(uid, code);

      await expect(promise).rejects.toThrow(/Phone number not supported.*/);
      expect(mockLogger.error).toHaveBeenCalledTimes(1);
    });

    it('will not confirm a valid sms code for signin', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockReturnValue({});

      const result = await service.confirmSetupCode(uid, code);

      expect(result).toBeFalsy();
      expect(mockRecoveryPhoneManager.getUnconfirmed).toHaveBeenCalledWith(
        uid,
        code
      );
    });

    it('can confirm valid sms code used for setup', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockResolvedValue({
        isSetup: true,
        phoneNumber,
      });
      mockRecoveryPhoneManager.registerPhoneNumber.mockResolvedValue({});
      mockSmsManager.phoneNumberLookup.mockResolvedValueOnce({
        phoneNumber: '+15005550000',
      });

      const result = await service.confirmSetupCode(uid, code);

      expect(result).toEqual(true);
      expect(mockRecoveryPhoneManager.getUnconfirmed).toHaveBeenCalledWith(
        uid,
        code
      );
      expect(mockRecoveryPhoneManager.registerPhoneNumber).toHaveBeenCalledWith(
        uid,
        phoneNumber,
        { phoneNumber: '+15005550000' }
      );
    });

    it('can indicate invalid sms code', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockReturnValue(null);

      const result = await service.confirmSetupCode(uid, code);

      expect(result).toEqual(false);
      expect(mockRecoveryPhoneManager.getUnconfirmed).toHaveBeenCalledWith(
        uid,
        code
      );
    });

    it('throws library error while confirming sms code', () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockRejectedValueOnce(mockError);
      expect(service.confirmSetupCode(uid, code)).rejects.toEqual(mockError);
    });

    it('throws library error while registering phone number for sms code', () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockResolvedValue({
        isSetup: true,
      });
      mockRecoveryPhoneManager.registerPhoneNumber.mockRejectedValue(mockError);
      expect(service.confirmSetupCode(uid, code)).rejects.toEqual(mockError);
    });
  });

  describe('confirm signin code', () => {
    it('can confirm valid sms code', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockReturnValue({});

      const result = await service.confirmCode(uid, code);

      expect(result).toBeTruthy();
      expect(mockRecoveryPhoneManager.getUnconfirmed).toHaveBeenCalledWith(
        uid,
        code
      );
    });

    it('will not confirm valid sms code used for setup', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockReturnValue({
        isSetup: true,
      });

      const result = await service.confirmCode(uid, code);

      expect(result).toBeFalsy();
    });

    it('will not confirm unknown sms code used', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockReturnValue(null);

      const result = await service.confirmCode(uid, code);

      expect(result).toBeFalsy();
    });
  });

  describe('removePhoneNumber', () => {
    it('should remove a phone number', async () => {
      mockRecoveryPhoneManager.removePhoneNumber.mockResolvedValueOnce(true);
      const result = await service.removePhoneNumber(uid);
      expect(result).toBeTruthy();
      expect(mockRecoveryPhoneManager.removePhoneNumber).toHaveBeenCalledWith(
        uid
      );
    });

    it('should throw if phone number not found', () => {
      const error = new RecoveryNumberNotExistsError(uid);
      mockRecoveryPhoneManager.removePhoneNumber.mockRejectedValueOnce(error);
      expect(service.removePhoneNumber(uid)).rejects.toThrow(error);
    });
  });

  describe('sendCode', () => {
    it('should send sms code', async () => {
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockResolvedValueOnce({
        phoneNumber,
      });
      mockOtpManager.generateCode.mockResolvedValueOnce(code);
      mockSmsManager.sendSMS.mockResolvedValue({ status: 'success' });

      const result = await service.sendCode(uid, mockGetFormattedMessage);

      expect(result).toBeTruthy();
      expect(
        mockRecoveryPhoneManager.getConfirmedPhoneNumber
      ).toHaveBeenCalledWith(uid);
      expect(mockRecoveryPhoneManager.storeUnconfirmed).toHaveBeenCalledWith(
        uid,
        code,
        phoneNumber,
        false
      );
      expect(mockOtpManager.generateCode).toHaveBeenCalled();
      expect(mockSmsManager.sendSMS).toHaveBeenCalledWith({
        to: phoneNumber,
        body: (await mockGetFormattedMessage(code)).msg,
        statusCallback: expect.stringContaining(mockWebhookUrl),
      });
      // Storing overwrites the previous record, so no wipe is needed.
      expect(mockRecoveryPhoneManager.removeCode).not.toHaveBeenCalled();
    });

    it('should fallback to the short message', async () => {
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockResolvedValueOnce({
        phoneNumber,
      });
      mockOtpManager.generateCode.mockResolvedValueOnce(code);
      mockSmsManager.sendSMS.mockResolvedValue({ status: 'success' });

      const result = await service.sendCode(uid, async () => ({
        msg: new Array(161).fill('z').join(''),
        shortMsg: `Your Mozilla Account code is ${code}`,
        failsafeMsg: `${code}`,
      }));

      expect(result).toBeTruthy();
      expect(mockSmsManager.sendSMS).toHaveBeenCalledWith({
        to: phoneNumber,
        body: `Your Mozilla Account code is ${code}`,
        statusCallback: expect.stringContaining(mockWebhookUrl),
      });
    });

    it('should fallback to the fail safe message', async () => {
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockResolvedValueOnce({
        phoneNumber,
      });
      mockOtpManager.generateCode.mockResolvedValueOnce(code);
      mockSmsManager.sendSMS.mockResolvedValue({ status: 'success' });

      const result = await service.sendCode(uid, async () => ({
        msg: new Array(161).fill('z').join(''),
        shortMsg: new Array(161).fill('z').join(''),
        failsafeMsg: `Failsafe: ${code}`,
      }));

      expect(result).toBeTruthy();
      expect(mockSmsManager.sendSMS).toHaveBeenCalledWith({
        to: phoneNumber,
        body: `Failsafe: ${code}`,
        statusCallback: expect.stringContaining(mockWebhookUrl),
      });
    });

    it('should return false if message fails to send', async () => {
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockResolvedValueOnce(
        phoneNumber
      );
      mockOtpManager.generateCode.mockResolvedValueOnce(code);
      mockSmsManager.sendSMS.mockResolvedValue({ status: 'failed' });

      const result = await service.sendCode(uid, mockGetFormattedMessage);

      expect(result).toBeFalsy();
    });

    it('should throw error if recovery phone number does not exist', async () => {
      const error = new RecoveryNumberNotExistsError(uid);
      mockRecoveryPhoneManager.getConfirmedPhoneNumber.mockRejectedValue(error);
      expect(service.sendCode(uid, mockGetFormattedMessage)).rejects.toThrow(
        error
      );
    });
  });

  describe('available', () => {
    const region = 'US';

    beforeEach(() => {
      mockRecoveryPhoneConfig.enabled = true;
      mockRecoveryPhoneConfig.allowedRegions = ['US'];
    });

    it('should return false if region is not in allowedRegions', async () => {
      mockRecoveryPhoneConfig.allowedRegions = ['USA'];
      const result = await service.available(uid, region);
      expect(result).toBe(false);
    });

    it('should return false if user has confirmed phone number', async () => {
      jest.spyOn(service, 'hasConfirmed').mockResolvedValue({ exists: true });
      const result = await service.available(uid, region);
      expect(result).toBe(false);
    });
  });

  describe('can disabled service', () => {
    beforeAll(() => {
      mockRecoveryPhoneConfig.enabled = false;
    });
    afterAll(() => {
      mockRecoveryPhoneConfig.enabled = true;
    });
    it('can disable', () => {
      expect(service.available(uid, 'US')).resolves.toEqual(false);
      expect(service.confirmSetupCode(uid, '000000')).rejects.toEqual(
        new RecoveryPhoneNotEnabled()
      );
      expect(service.confirmCode(uid, '000000')).rejects.toEqual(
        new RecoveryPhoneNotEnabled()
      );
      expect(service.sendCode(uid, mockGetFormattedMessage)).rejects.toEqual(
        new RecoveryPhoneNotEnabled()
      );
      expect(
        service.setupPhoneNumber(uid, '+15550005555', mockGetFormattedMessage)
      ).rejects.toEqual(new RecoveryPhoneNotEnabled());
    });
  });

  describe('strip phone number', () => {
    it('can strip number', () => {
      const phoneNumber = '+123456789';

      expect(service.stripPhoneNumber(phoneNumber)).toEqual(phoneNumber);
      expect(service.stripPhoneNumber(phoneNumber, -1)).toEqual('');
      expect(service.stripPhoneNumber(phoneNumber, 0)).toEqual('');
      expect(service.stripPhoneNumber(phoneNumber, 2)).toEqual('89');
      expect(service.stripPhoneNumber(phoneNumber, 4)).toEqual('6789');
      expect(service.stripPhoneNumber(phoneNumber, 9)).toEqual('123456789');
      expect(service.stripPhoneNumber(phoneNumber, 12)).toEqual('123456789');
    });
    it('can strip NANP national_format number and should not display format', () => {
      const phoneNumber = '(123) 456-7890';

      expect(service.stripPhoneNumber(phoneNumber)).toEqual(phoneNumber);
      expect(service.stripPhoneNumber(phoneNumber, -1)).toEqual('');
      expect(service.stripPhoneNumber(phoneNumber, 0)).toEqual('');
      expect(service.stripPhoneNumber(phoneNumber, 4)).toEqual('7890');
      expect(service.stripPhoneNumber(phoneNumber, 10)).toEqual('1234567890');
      expect(service.stripPhoneNumber(phoneNumber, 12)).toEqual('1234567890');
    });
    it('can strip non-NANP national_format number and should not display format', () => {
      const phoneNumber = '+33 9 87 65 43 21';

      expect(service.stripPhoneNumber(phoneNumber)).toEqual(phoneNumber);
      expect(service.stripPhoneNumber(phoneNumber, -1)).toEqual('');
      expect(service.stripPhoneNumber(phoneNumber, 0)).toEqual('');
      expect(service.stripPhoneNumber(phoneNumber, 4)).toEqual('4321');
      expect(service.stripPhoneNumber(phoneNumber, 9)).toEqual('987654321');
      expect(service.stripPhoneNumber(phoneNumber, 12)).toEqual('33987654321');
    });
    it('can handle being passed an empty string', () => {
      const phoneNumber = '';
      expect(service.stripPhoneNumber(phoneNumber, 4)).toEqual('');
    });
  });

  describe('mask national format', () => {
    it.each([
      { input: '(123) 456-7890', expected: '(•••) •••-7890' },
      { input: '+33 9 87 65 43 21', expected: '+•• • •• •• 43 21' },
      { input: '+15005551234', expected: '+•••••••1234' },
    ])('masks $input as $expected', ({ input, expected }) => {
      expect(service.maskNationalFormat(input)).toEqual(expected);
    });

    it('shows the requested number of trailing digits', () => {
      expect(service.maskNationalFormat('(123) 456-7890', 2)).toEqual(
        '(•••) •••-••90'
      );
    });

    it('is a no-op on an already masked number', () => {
      expect(service.maskNationalFormat('(•••) •••-7890')).toEqual(
        '(•••) •••-7890'
      );
    });

    it('masks nothing when the number has 4 or fewer digits', () => {
      expect(service.maskNationalFormat('7890')).toEqual('7890');
    });

    it('can handle being passed an empty string', () => {
      expect(service.maskNationalFormat('')).toEqual('');
    });
  });

  describe('can handle message status update', () => {
    it('can handle message status update', async () => {
      const messageUpdate = {
        AccountSid: 'AC123',
        From: '+123456789',
        MessageSid: 'MS123',
        MessageStatus: 'delivered' as MessageStatus,
      };
      await service.onMessageStatusUpdate(messageUpdate);
      expect(mockSmsManager.messageStatus).toHaveBeenCalledWith(messageUpdate);
    });
  });

  describe('verify twilio webhook signature', () => {
    const AccountSid = 'AC123';
    const From = '+123456789';

    afterEach(() => {
      mockTwilioConfig.authToken = undefined;
      mockTwilioConfig.validateWebhookCalls = true;
    });

    it('will always validate if validateWebhookCalls is false', () => {
      mockTwilioConfig.validateWebhookCalls = false;
      expect(service.validateTwilioWebhookCallback({})).toBeTruthy();
    });

    describe('twilio signature', () => {
      /**
       * This is how Twilio generates the signature, see following doc for more info:
       * https://www.twilio.com/docs/usage/security#test-the-validity-of-your-webhook-signature
       *
       * Note that when using twilio API keys instead of the main twilio auth token, this approach won't work!
       * Unfortunately twilio doesn't offer any way to validate the signature with api keys.
       *
       */
      const twilioSignature = getExpectedTwilioSignature(
        mockAuthToken,
        mockWebhookUrl,
        {
          AccountSid,
          From,
        }
      );

      it('can validate twilio signature', () => {
        mockTwilioConfig.authToken = mockAuthToken;
        expect(
          service.validateTwilioWebhookCallback({
            twilio: {
              signature: twilioSignature,
              params: {
                AccountSid,
                From,
              },
            },
          })
        ).toBeTruthy();
      });

      it('can invalidate twilio signature due to bad payload', () => {
        mockTwilioConfig.authToken = mockAuthToken;
        const valid = service.validateTwilioWebhookCallback({
          twilio: {
            signature: twilioSignature,
            params: {
              AccountSid: AccountSid + '0',
              From: From + '0',
            },
          },
        });
        expect(valid).toBeFalsy();
      });

      it('can invalidate twilio signature due to bad signature', () => {
        mockTwilioConfig.authToken = mockAuthToken;
        const valid = service.validateTwilioWebhookCallback({
          twilio: {
            signature: twilioSignature + '0',
            params: {
              AccountSid,
              From,
            },
          },
        });
        expect(valid).toBeFalsy();
      });

      it('can create twilio webhook callback url', () => {
        mockTwilioConfig.authToken = mockAuthToken;
        mockTwilioConfig.webhookUrl = mockWebhookUrl;

        expect(service.createMessageStatusCallback()).toEqual(mockWebhookUrl);
      });
    });

    describe('fxa signature', () => {
      const { privateKey, publicKey } = createNewFxaKeyPair();
      const fxaMessage = createRandomFxaMessage();
      const fxaSignature = signFxaMessage(privateKey, fxaMessage);

      it('can validate fxa signature', () => {
        const valid = service.validateTwilioWebhookCallback({
          fxa: {
            signature: fxaSignature,
            message: fxaMessage,
          },
        });
        expect(valid).toBeFalsy();
      });

      it('can invalidate fxa-signature due to bad payload', () => {
        const valid = service.validateTwilioWebhookCallback({
          fxa: {
            signature: fxaSignature,
            message: '00',
          },
        });
        expect(valid).toBeFalsy();
      });

      it('can validate fxa-signature due to bad signature', () => {
        const valid = service.validateTwilioWebhookCallback({
          fxa: {
            signature: '00',
            message: fxaMessage,
          },
        });
        expect(valid).toBeFalsy();
      });

      it('can create fxa webhook callback url', () => {
        mockTwilioConfig.authToken = undefined;
        mockTwilioConfig.webhookUrl = mockWebhookUrl;
        mockTwilioConfig.fxaPrivateKey = privateKey;
        mockTwilioConfig.fxaPublicKey = publicKey;

        const url = service.createMessageStatusCallback();
        expect(url).toContain(mockWebhookUrl);
        expect(url).toContain('?fxaSignature=');
        expect(url).toContain('&fxaMessage=');
      });
    });
  });

  describe('validate setup code', () => {
    it('returns true for a valid setup code', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockResolvedValueOnce({
        isSetup: true,
      });
      const result = await service.validateSetupCode(uid, code);

      expect(result).toBe(true);
      expect(mockRecoveryPhoneManager.getUnconfirmed).toHaveBeenCalledTimes(1);
      expect(mockRecoveryPhoneManager.getUnconfirmed).toHaveBeenCalledWith(
        uid,
        code
      );
    });
    it('returns false if data is null', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockResolvedValueOnce(null);
      const result = await service.validateSetupCode(uid, code);

      expect(result).toBe(false);
      expect(mockRecoveryPhoneManager.getUnconfirmed).toHaveBeenCalledTimes(1);
      expect(mockRecoveryPhoneManager.getUnconfirmed).toHaveBeenCalledWith(
        uid,
        code
      );
    });

    it('returns false if data is not a setup code', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockResolvedValueOnce({
        isSetup: false,
      });
      const result = await service.validateSetupCode(uid, code);

      expect(result).toBe(false);
      expect(mockRecoveryPhoneManager.getUnconfirmed).toHaveBeenCalledTimes(1);
      expect(mockRecoveryPhoneManager.getUnconfirmed).toHaveBeenCalledWith(
        uid,
        code
      );
    });
  });

  describe('replace phone number', () => {
    it('replaces code successfully', async () => {
      mockRecoveryPhoneManager.changePhoneNumber.mockResolvedValue(true);
      mockRecoveryPhoneManager.getUnconfirmed.mockResolvedValueOnce({
        isSetup: true,
        phoneNumber,
      });
      const result = await service.changePhoneNumber(uid, code);

      expect(result).toBe(true);
    });

    it('rejects phone number that has been used for too many accounts', async () => {
      mockRecoveryPhoneManager.getUnconfirmed.mockResolvedValueOnce({
        isSetup: true,
        phoneNumber,
      });
      mockRecoveryPhoneManager.getCountByPhoneNumber.mockResolvedValueOnce(5);

      await expect(service.changePhoneNumber(uid, code)).rejects.toThrow(
        new RecoveryPhoneRegistrationLimitReached(phoneNumber)
      );
    });

    it('returns false if there is no existing unconfirmed code', async () => {
      mockRecoveryPhoneManager.changePhoneNumber.mockResolvedValue(true);
      mockRecoveryPhoneManager.getUnconfirmed.mockResolvedValueOnce({});

      const result = await service.changePhoneNumber(uid, code);

      expect(result).toBe(false);
    });

    it('returns false if existing unconfirmed code is not for setup', async () => {
      mockRecoveryPhoneManager.changePhoneNumber.mockResolvedValue(true);
      mockRecoveryPhoneManager.getUnconfirmed.mockResolvedValueOnce({
        isSetup: false,
        phoneNumber,
      });
      const result = await service.changePhoneNumber(uid, code);

      expect(result).toBe(false);
    });
  });

  describe('phone number lookup by credential mode', () => {
    beforeEach(() => {
      mockRecoveryPhoneManager.getUnconfirmed.mockResolvedValue({
        isSetup: true,
        phoneNumber,
      });
      mockRecoveryPhoneManager.registerPhoneNumber.mockResolvedValue(true);
      mockRecoveryPhoneManager.changePhoneNumber.mockResolvedValue(true);
    });

    it('skips the lookup on confirmSetupCode in test credential mode', async () => {
      mockTwilioConfig.credentialMode = 'test';
      mockSmsManager.phoneNumberLookup.mockRejectedValue(
        new Error('Twilio 20429: Too many requests')
      );

      const result = await service.confirmSetupCode(uid, code);

      expect(result).toBe(true);
      expect(mockSmsManager.phoneNumberLookup).not.toHaveBeenCalled();
      expect(mockRecoveryPhoneManager.registerPhoneNumber).toHaveBeenCalledWith(
        uid,
        phoneNumber,
        { phoneNumber, nationalFormat: '(500) 555-1234' }
      );
    });

    it('stores no national format for a non-US number in test credential mode', async () => {
      mockTwilioConfig.credentialMode = 'test';
      mockRecoveryPhoneManager.getUnconfirmed.mockResolvedValue({
        isSetup: true,
        phoneNumber: '+447700900123',
      });

      await service.confirmSetupCode(uid, code);

      expect(mockRecoveryPhoneManager.registerPhoneNumber).toHaveBeenCalledWith(
        uid,
        '+447700900123',
        { phoneNumber: '+447700900123' }
      );
    });

    it('skips the lookup on changePhoneNumber in test credential mode', async () => {
      mockTwilioConfig.credentialMode = 'test';
      mockSmsManager.phoneNumberLookup.mockRejectedValue(
        new Error('Twilio 20429: Too many requests')
      );

      const result = await service.changePhoneNumber(uid, code);

      expect(result).toBe(true);
      expect(mockSmsManager.phoneNumberLookup).not.toHaveBeenCalled();
      expect(mockRecoveryPhoneManager.changePhoneNumber).toHaveBeenCalledWith(
        uid,
        phoneNumber,
        { phoneNumber, nationalFormat: '(500) 555-1234' }
      );
    });

    it('calls the lookup once on confirmSetupCode in default credential mode', async () => {
      await service.confirmSetupCode(uid, code);

      expect(mockSmsManager.phoneNumberLookup).toHaveBeenCalledTimes(1);
      expect(mockSmsManager.phoneNumberLookup).toHaveBeenCalledWith(
        phoneNumber
      );
    });

    it('calls the lookup once on changePhoneNumber in default credential mode', async () => {
      await service.changePhoneNumber(uid, code);

      expect(mockSmsManager.phoneNumberLookup).toHaveBeenCalledTimes(1);
      expect(mockSmsManager.phoneNumberLookup).toHaveBeenCalledWith(
        phoneNumber
      );
    });
  });
});
