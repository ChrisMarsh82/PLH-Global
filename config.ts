import { generateDeploymentConfig } from "scripts";
import { loadEncryptedConfig} from "scripts";
const config = generateDeploymentConfig("plh_global_test");

config.google_drive.sheets_overrides = [
  {
    "folderId": "1Jo1-q7KOE4gC2XRKEMcU9bXnrwB5oCRC",
    "path": "data_list/"
  }
]

config.libraries = [
  {
    "repo": "https://github.com/ChrisMarsh82/PLH-library-menu.git",
    "tag": "main"
  }
]

config.git = {
  content_tag_latest: "1.2.46",
};


config.web.favicon_asset = "images/logos/favicon.png";
config.api.db_name = "plh_facilitator_cw"

config.app_data.output_path = "./app_data";

config.app_config.APP_LANGUAGES.default = "cw_pap";
config.app_config.APP_SIDEMENU_DEFAULTS.title = "Mayor Konektá";
config.app_config.APP_HEADER_DEFAULTS.title = "Mayor Konektá";
config.app_config.APP_HEADER_DEFAULTS.hidden = true;
config.app_config.NOTIFICATION_DEFAULTS.title = "New message from Mayor Konektá";
config.app_config.NOTIFICATION_DEFAULTS.text = "You have a new message from Mayor Konektá";
config.app_config.APP_UPDATES.enabled = true;
config.app_config.APP_UPDATES.completeUpdateTemplate = "app_update_complete";
config.app_config.APP_FOOTER_DEFAULTS.template = "footer";
config.app_config.APP_FOOTER_DEFAULTS.background = "none";
config.app_config.APP_THEMES.available = ["plh_facilitator_cw"];
config.app_config.APP_THEMES.defaultThemeName = "plh_facilitator_cw";

config.error_logging = { dsn: "https://2eaa21152a344a62890d6801802fd635@app.glitchtip.com/11777"};

export default config;