import { ChannelID } from './channelid';

const ENCODED = 'IZ5B8Wj2qR1NlsNbSXQ2Fg';

describe('ChannelID', () => {
  it('generates a 16 byte id encoded as 22 base64url characters', () => {
    expect(ChannelID.generate().key).toMatch(/^[A-Za-z0-9_-]{22}$/);
  });

  it('generates a different id each time', () => {
    expect(ChannelID.generate().key).not.toBe(ChannelID.generate().key);
  });

  it('round-trips an encoded id', () => {
    expect(ChannelID.fromString(ENCODED)?.toString()).toBe(ENCODED);
  });

  it('accepts base64 padding', () => {
    expect(ChannelID.fromString(`${ENCODED}==`)?.key).toBe(ENCODED);
  });

  it('keeps only the first 16 bytes of a longer id', () => {
    expect(ChannelID.fromString(`${ENCODED}AAAA`)?.key).toBe(ENCODED);
  });

  it.each(['', 'short', '!!!!', ENCODED.slice(0, -2)])(
    'rejects %p, which decodes to fewer than 16 bytes',
    (encoded) => {
      expect(ChannelID.fromString(encoded)).toBeNull();
    }
  );

  it('serializes to its encoded form in JSON', () => {
    expect(JSON.stringify({ id: ChannelID.fromString(ENCODED) })).toBe(
      `{"id":"${ENCODED}"}`
    );
  });

  it('equals another id with the same bytes', () => {
    const a = ChannelID.fromString(ENCODED) as ChannelID;
    const b = ChannelID.fromString(ENCODED) as ChannelID;
    expect(a.equals(b)).toBe(true);
  });

  it('does not equal an id with different bytes', () => {
    const a = ChannelID.fromString(ENCODED) as ChannelID;
    expect(a.equals(ChannelID.generate())).toBe(false);
  });
});
