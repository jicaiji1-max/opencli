import { cli, Strategy } from '../../registry.js';

export const statusCommand = cli({
  site: 'doubao',
  name: 'status',
  description: 'Check Doubao chat page availability',
  domain: 'www.doubao.com',
  strategy: Strategy.COOKIE,
  browser: true,
  navigateBefore: false,
  args: [],
  columns: ['Status', 'Url', 'Title'],
  func: async (page) => {
    const url = await page.evaluate('window.location.href');
    const title = await page.evaluate('document.title');
    return [{ Status: 'Connected', Url: url, Title: title }];
  },
});