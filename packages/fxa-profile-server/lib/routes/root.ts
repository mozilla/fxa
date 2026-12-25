/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Request, ResponseToolkit } from '@hapi/hapi';
import { exec } from 'child_process';
import path = require('path');

import Joi = require('joi');

import { version } from '../../package.json';
let commitHash: string | undefined, source: string | undefined;

// See if config/version.json exists (part of rpm builds)
try {
  const info = require('../../config/version.json');
  commitHash = info.version.hash;
  source = info.version.source;
} catch (e) {
  /* ignore */
}

export = {
  response: {
    schema: Joi.object({
      version: Joi.string().required(),
      commit: Joi.string().required(),
      source: Joi.string().required(),
    }),
  },
  handler: async function index(req: Request, h: ResponseToolkit) {
    function sendReply() {
      return h
        .response({
          version: version,
          commit: commitHash,
          source: source,
        })
        .spaces(2)
        .suffix('\n');
    }

    if (commitHash) {
      return sendReply();
    }

    function getVersion() {
      return new Promise<void>((resolve) => {
        // figure it out from .git
        const gitDir = path.resolve(__dirname, '..', '..', '..', '..', '.git');
        // eslint-disable-next-line handle-callback-err
        exec('git rev-parse HEAD', { cwd: gitDir }, (err, stdout) => {
          commitHash = stdout.replace(/\s+/, '') || 'N/A';
          const configPath = path.join(gitDir, 'config');
          const cmd = 'git config --get remote.origin.url';
          const env = Object.assign({}, process.env, {
            GIT_CONFIG: configPath,
          });
          // eslint-disable-next-line handle-callback-err
          exec(cmd, { env }, (err, stdout) => {
            source = stdout.replace(/\s+/, '') || 'N/A';
            resolve();
          });
        });
      });
    }

    await getVersion();
    return sendReply();
  },
};
