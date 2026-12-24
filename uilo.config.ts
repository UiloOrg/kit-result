import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UResult',
      slug: 'result',
      siteId: 'kit',
      sitePath: 'components/result',
      category: { 'zh-CN': '反馈', 'en-US': 'Feedback' },
      examplesOrder: ['BasicDemo', 'FeaturesDemo', 'VisualDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
