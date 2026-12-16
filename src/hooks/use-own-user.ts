import { MeetingData, PluginApi } from 'bigbluebutton-html-plugin-sdk';
import { CURRENT_USER_OPTIONS, CURRENT_USER_SUBSCRIPTION } from '../graphql/queries';
import { OwnUser, OwnUserResponse } from '../commons/types';

const pickLockSettings = (meeting: MeetingData) => ({ lockSettings: meeting.lockSettings });

/**
 * The current user, only while the other queries may leave them out: with the user list hidden
 * by the lock settings, the server may not send a locked viewer even to themself.
 */
export const useOwnHiddenUser = (pluginApi: PluginApi): OwnUser | undefined => {
  const { data } = pluginApi.useCustomSubscription!<OwnUserResponse>(
    CURRENT_USER_SUBSCRIPTION,
    CURRENT_USER_OPTIONS,
  ) || {};
  const { data: meeting } = pluginApi.useMeetingData!(pickLockSettings) || {};
  const ownUser = data?.user_current?.[0];
  const isHidden = meeting?.lockSettings?.hideUserList && ownUser?.locked && !ownUser.isModerator;
  return isHidden ? ownUser : undefined;
};

export default useOwnHiddenUser;
