/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

export default function (grunt: any) {
  grunt.config('eslint', {
    app: {
      src: [
        '{,bin/,config/,grunttasks/,lib/**/,scripts/**/,test/**/}*.{js,ts}',
      ],
    },
  });
  grunt.registerTask('quicklint', 'lint the modified files', 'newer:eslint');
}
