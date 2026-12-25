/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import loadGruntTasks from 'load-grunt-tasks';

import copyright from './grunttasks/copyright.ts';
import eslint from './grunttasks/eslint.ts';
import ftl from './grunttasks/ftl.ts';

export default function (grunt: any) {
  loadGruntTasks(grunt);

  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),
  });

  // grunt.loadTasks() finds only .js and .coffee files.
  copyright(grunt);
  eslint(grunt);
  ftl(grunt);

  grunt.registerTask('default', ['eslint', 'copyright']);
  grunt.registerTask('mailer', ['templates', 'copy:strings']);
}
