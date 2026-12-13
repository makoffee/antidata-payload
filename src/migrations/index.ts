import * as migration_20260322_233115_initial from './20260322_233115_initial';
import * as migration_20261105_191236_add_projects from './20261105_191236_add_projects';
import * as migration_20261105_200144_add_logo_wall from './20261105_200144_add_logo_wall';
import * as migration_20261105_202957_archive_portfolio_option from './20261105_202957_archive_portfolio_option';
import * as migration_20261105_204014_add_card_grid from './20261105_204014_add_card_grid';
import * as migration_20261105_204643_card_icons_blocks from './20261105_204643_card_icons_blocks';
import * as migration_20261109_101722_archive_project_layout from './20261109_101722_archive_project_layout';
import * as migration_20261109_115717_logo_wall_dark_logos from './20261109_115717_logo_wall_dark_logos';
import * as migration_20261109_122803_card_grid_background from './20261109_122803_card_grid_background';
import * as migration_20261109_124729_project_story_image from './20261109_124729_project_story_image';
import * as migration_20261110_102131_hero_intro_animation from './20261110_102131_hero_intro_animation';
import * as migration_20261110_110104_hero_keywords from './20261110_110104_hero_keywords';
import * as migration_20261110_221809_cta_background_image from './20261110_221809_cta_background_image';
import * as migration_20261112_094421_project_experience from './20261112_094421_project_experience';
import * as migration_20261112_145956_project_screens from './20261112_145956_project_screens';
import * as migration_20261113_081259_appearance_global from './20261113_081259_appearance_global';
import * as migration_20261113_143247_brand_button_appearance from './20261113_143247_brand_button_appearance';
import * as migration_20261116_085004_user_avatar from './20261116_085004_user_avatar';
import * as migration_20261116_104527_admin_branding from './20261116_104527_admin_branding';
import * as migration_20261116_105422_admin_branding_two_fields from './20261116_105422_admin_branding_two_fields';
import * as migration_20261124_205531_security_settings_ from './20261124_205531_security_settings_';
import * as migration_20261124_210539_payload_upgrade from './20261124_210539_payload_upgrade';
import * as migration_20261125_010028_bot_response from './20261125_010028_bot_response';
import * as migration_20261213_173724_screens_keep_background_light from './20261213_173724_screens_keep_background_light';

export const migrations = [
  {
    up: migration_20260322_233115_initial.up,
    down: migration_20260322_233115_initial.down,
    name: '20260322_233115_initial',
  },
  {
    up: migration_20261105_191236_add_projects.up,
    down: migration_20261105_191236_add_projects.down,
    name: '20261105_191236_add_projects',
  },
  {
    up: migration_20261105_200144_add_logo_wall.up,
    down: migration_20261105_200144_add_logo_wall.down,
    name: '20261105_200144_add_logo_wall',
  },
  {
    up: migration_20261105_202957_archive_portfolio_option.up,
    down: migration_20261105_202957_archive_portfolio_option.down,
    name: '20261105_202957_archive_portfolio_option',
  },
  {
    up: migration_20261105_204014_add_card_grid.up,
    down: migration_20261105_204014_add_card_grid.down,
    name: '20261105_204014_add_card_grid',
  },
  {
    up: migration_20261105_204643_card_icons_blocks.up,
    down: migration_20261105_204643_card_icons_blocks.down,
    name: '20261105_204643_card_icons_blocks',
  },
  {
    up: migration_20261109_101722_archive_project_layout.up,
    down: migration_20261109_101722_archive_project_layout.down,
    name: '20261109_101722_archive_project_layout',
  },
  {
    up: migration_20261109_115717_logo_wall_dark_logos.up,
    down: migration_20261109_115717_logo_wall_dark_logos.down,
    name: '20261109_115717_logo_wall_dark_logos',
  },
  {
    up: migration_20261109_122803_card_grid_background.up,
    down: migration_20261109_122803_card_grid_background.down,
    name: '20261109_122803_card_grid_background',
  },
  {
    up: migration_20261109_124729_project_story_image.up,
    down: migration_20261109_124729_project_story_image.down,
    name: '20261109_124729_project_story_image',
  },
  {
    up: migration_20261110_102131_hero_intro_animation.up,
    down: migration_20261110_102131_hero_intro_animation.down,
    name: '20261110_102131_hero_intro_animation',
  },
  {
    up: migration_20261110_110104_hero_keywords.up,
    down: migration_20261110_110104_hero_keywords.down,
    name: '20261110_110104_hero_keywords',
  },
  {
    up: migration_20261110_221809_cta_background_image.up,
    down: migration_20261110_221809_cta_background_image.down,
    name: '20261110_221809_cta_background_image',
  },
  {
    up: migration_20261112_094421_project_experience.up,
    down: migration_20261112_094421_project_experience.down,
    name: '20261112_094421_project_experience',
  },
  {
    up: migration_20261112_145956_project_screens.up,
    down: migration_20261112_145956_project_screens.down,
    name: '20261112_145956_project_screens',
  },
  {
    up: migration_20261113_081259_appearance_global.up,
    down: migration_20261113_081259_appearance_global.down,
    name: '20261113_081259_appearance_global',
  },
  {
    up: migration_20261113_143247_brand_button_appearance.up,
    down: migration_20261113_143247_brand_button_appearance.down,
    name: '20261113_143247_brand_button_appearance',
  },
  {
    up: migration_20261116_085004_user_avatar.up,
    down: migration_20261116_085004_user_avatar.down,
    name: '20261116_085004_user_avatar',
  },
  {
    up: migration_20261116_104527_admin_branding.up,
    down: migration_20261116_104527_admin_branding.down,
    name: '20261116_104527_admin_branding',
  },
  {
    up: migration_20261116_105422_admin_branding_two_fields.up,
    down: migration_20261116_105422_admin_branding_two_fields.down,
    name: '20261116_105422_admin_branding_two_fields',
  },
  {
    up: migration_20261124_205531_security_settings_.up,
    down: migration_20261124_205531_security_settings_.down,
    name: '20261124_205531_security_settings_',
  },
  {
    up: migration_20261124_210539_payload_upgrade.up,
    down: migration_20261124_210539_payload_upgrade.down,
    name: '20261124_210539_payload_upgrade',
  },
  {
    up: migration_20261125_010028_bot_response.up,
    down: migration_20261125_010028_bot_response.down,
    name: '20261125_010028_bot_response',
  },
  {
    up: migration_20261213_173724_screens_keep_background_light.up,
    down: migration_20261213_173724_screens_keep_background_light.down,
    name: '20261213_173724_screens_keep_background_light'
  },
];
