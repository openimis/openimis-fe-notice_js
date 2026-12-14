import React, { Component } from "react";
import { connect } from "react-redux";
import { ScreenShare, ListAlt } from "@mui/icons-material";
import { formatMessage, MainMenuContribution, withModulesManager, injectIntl } from "@openimis/fe-core";
import { RIGHT_NOTICE_SEARCH, RIGHT_NOTICE_ADD } from "../constants";
const NOTICE_MAIN_MENU_CONTRIBUTION_KEY = "notice.MainMenu";

class NoticeMainMenu extends Component {
  render() {
    const { rights } = this.props;
    let entries = [];
    if (rights.includes(RIGHT_NOTICE_SEARCH)) {
      entries.push({
        text: formatMessage(this.props.intl, "notice", "mainMenu"),
        icon: <ListAlt />,
        route: "/notice/notices",
      });
    }
    if (rights.includes(RIGHT_NOTICE_SEARCH)) {
      entries.push({
        text: formatMessage(this.props.intl, "notice", "mainMenu.published"),
        icon: <ListAlt />,
        route: "/notice/allNotices",
      });
    }

    if (!entries.length) return null;
    return (
      <MainMenuContribution
        {...this.props}
        header={formatMessage(this.props.intl, "notice", "mainMenu")}
        icon={<ScreenShare />}
        entries={entries}
      />
    );
  }
}

const mapStateToProps = (state) => ({
  rights: !!state.core && !!state.core.user && !!state.core.user.i_user ? state.core.user.i_user.rights : [],
});
export default withModulesManager(injectIntl(connect(mapStateToProps)(NoticeMainMenu)));
