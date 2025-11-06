import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "doc",
      id: "api/v-ad-agent-rest-api",
    },
    {
      type: "category",
      label: "playback",
      items: [
        {
          type: "doc",
          id: "api/start-playback",
          label: "재생 시작",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/stop-playback",
          label: "재생 중지",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/pause-playback",
          label: "일시정지",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/get-status",
          label: "상태 조회",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "playlist",
      items: [
        {
          type: "doc",
          id: "api/get-playlist",
          label: "플레이리스트 조회",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/set-playlist",
          label: "플레이리스트 설정",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
