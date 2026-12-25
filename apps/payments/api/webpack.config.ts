import { NxAppWebpackPlugin } from '@nx/webpack/app-plugin';
import { join } from 'path';

export default {
  output: {
    path: join(__dirname, '../../../dist/apps/payments/api'),
    ...(process.env.NODE_ENV !== 'production' && {
      devtoolModuleFilenameTemplate: '[absolute-resource-path]',
    }),
  },
  plugins: [
    new NxAppWebpackPlugin({
      target: 'node',
      compiler: 'tsc',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      assets: [
        './src/assets',
        { input: './config', glob: 'version.json', output: './config' },
      ],
      optimization: false,
      outputHashing: 'none',
      generatePackageJson: true,
      // @ts-expect-error the plugin names this option sourceMap, so it has no effect
      sourceMaps: true,
    }),
  ],
};
