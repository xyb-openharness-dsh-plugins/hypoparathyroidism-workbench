/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（家族口径，甲旁减版）。
 * `id` 必须与 cordis.patch.yml 的 insert id 一致（hypoparathyroidism-main）。
 * API_PREFIX 是宿主挂载前缀（含 /api，家族 甲旁减 仓口径）；页面拼 `${API_PREFIX}/bootstrap`。
 * 守卫只禁「交界处重复 /api」，不许 includes('/api') 一刀切（家族踩 4）。
 */
export const PLUGIN_ID = 'hypoparathyroidism-main';
export const PACKAGE_NAME = '@xyb-community/hypoparathyroidism-workbench';
export const API_PREFIX = '/api/hypoparathyroidism';
export const UI_MOUNT = '/hypoparathyroidism';
export const HOME_DIR = 'hypoparathyroidism';
export const DB_FILE = 'hypoparathyroidism-workbench.sqlite';
export const UI_ENTRY = 'index.html';
export const DEV_PORT = 8149;
