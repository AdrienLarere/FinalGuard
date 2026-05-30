'use client';
/* Shared app state: auth, credits, recheck navigation intent. */

import React from 'react';

const Ctx = React.createContext({
  authed: false,
  login: function () {},
  logout: function () {},
  credits: 0,
  addCredits: function () {},
  spendCredits: function () {},
  recheckTarget: null,
  setRecheckTarget: function () {},
  editorTarget: null,
  setEditorTarget: function () {},
  reportSource: 'sample',
  setReportSource: function () {}
});

const STARTING_CREDITS = 100;

export function AppProvider(props) {
  const [authed, setAuthed] = React.useState(false);
  const [credits, setCredits] = React.useState(STARTING_CREDITS);
  const [recheckTarget, setRecheckTarget] = React.useState(null);
  const [editorTarget, setEditorTarget] = React.useState(null);
  const [reportSource, setReportSource] = React.useState('sample');

  const value = React.useMemo(function () {
    return {
      authed: authed,
      login: function () { setAuthed(true); },
      logout: function () { setAuthed(false); },
      credits: credits,
      addCredits: function (n) { setCredits(function (c) { return c + n; }); },
      spendCredits: function (n) { setCredits(function (c) { return Math.max(0, c - n); }); },
      recheckTarget: recheckTarget,
      setRecheckTarget: setRecheckTarget,
      editorTarget: editorTarget,
      setEditorTarget: setEditorTarget,
      reportSource: reportSource,
      setReportSource: setReportSource
    };
  }, [authed, credits, recheckTarget, editorTarget, reportSource]);

  return React.createElement(Ctx.Provider, { value: value }, props.children);
}

export function useApp() {
  return React.useContext(Ctx);
}
