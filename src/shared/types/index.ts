export type {
  Profile,
  ProfileInput,
  ProfileGroup,
  ProfileGroupInput,
  CardBrand,
  GenerateProfilesOptions,
} from './profile';

export type NavigationModule =
  | 'profiles'
  | 'proxies'
  | 'accounts'
  | 'captcha'
  | 'inbox'
  | 'browser'
  | 'analytics';

export interface AppSettings {
  defaultRegion: 'US' | 'UK' | 'CA' | 'AU';
  defaultExportFormat: string;
  sidebarCollapsed: boolean;
}
