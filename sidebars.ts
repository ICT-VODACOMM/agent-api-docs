import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: '인터페이스',
      items: [
        {
          type: 'category',
          label: 'REST API',
          items: [
            'rest-api',
            {
              type: 'category',
              label: 'API 레퍼런스',
              link: {
                type: 'doc',
                id: 'api/v-ad-agent-rest-api',
              },
              items: [
                {
                  type: 'category',
                  label: '재생 제어',
                  items: [
                    'api/start-playback',
                    'api/stop-playback',
                    'api/pause-playback',
                    'api/get-status',
                  ],
                },
                {
                  type: 'category',
                  label: '플레이리스트',
                  items: [
                    'api/get-playlist',
                    'api/set-playlist',
                  ],
                },
              ],
            },
          ],
        },
        'namedpipe',
      ],
    },
    'changelog',
  ],
};

export default sidebars;
