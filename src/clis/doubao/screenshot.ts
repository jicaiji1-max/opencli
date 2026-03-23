import { cli, Strategy } from '../../registry.js';

export const screenshotCommand = cli({
  site: 'doubao',
  name: 'screenshot',
  description: 'Capture a screenshot of the Doubao AI window',
  domain: 'www.doubao.com',
  strategy: Strategy.COOKIE,
  browser: true,
  navigateBefore: false,
  args: [
    { name: 'output', required: false, help: 'Output file path, default: /tmp/doubao-screenshot.png' },
  ],
  columns: ['Status', 'File'],
  func: async (page, kwargs) => {
    const outputPath = (kwargs.output as string) || '/tmp/doubao-screenshot.png';

    try {
      await page.screenshot({ path: outputPath });
      return [{ Status: 'Success', File: outputPath }];
    } catch (e: any) {
      return [{ Status: 'Error: ' + e.message, File: '' }];
    }
  },
});