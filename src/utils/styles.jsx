import React, { forwardRef } from "react";
import { ClassNames } from "@emotion/react";
import { useTheme } from "@mui/material/styles";

// Drop-in replacements for the @mui/styles (JSS) withStyles and withTheme HOCs.
// @mui/styles does not work with MUI 9, whose @mui/private-theming dropped the
// exports it imports; these keep the components' `classes`/`theme` props but
// generate the classes with Emotion, the engine MUI itself uses.

export const withTheme = (Component) => {
  const WithTheme = forwardRef((props, ref) => {
    const theme = useTheme();
    return <Component ref={ref} theme={theme} {...props} />;
  });
  WithTheme.displayName = `WithTheme(${Component.displayName || Component.name || "Component"})`;
  return WithTheme;
};

export const withStyles = (styles) => (Component) => {
  const WithStyles = forwardRef(({ classes: classesProp, ...props }, ref) => {
    const theme = useTheme();
    const rules = typeof styles === "function" ? styles(theme) : styles;
    return (
      <ClassNames>
        {({ css, cx }) => {
          const classes = Object.fromEntries(
            Object.entries(rules).map(([key, rule]) => [key, cx(css({ ...rule, label: key }), classesProp?.[key])]),
          );
          return <Component ref={ref} {...props} classes={classes} />;
        }}
      </ClassNames>
    );
  });
  WithStyles.displayName = `WithStyles(${Component.displayName || Component.name || "Component"})`;
  return WithStyles;
};
