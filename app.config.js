/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const appStatic = require('./app.json');

/**
 * Extends app.json for EAS/CI: Android SDK 35, R8/ProGuard, application id,
 * and ProGuard append rules from ./proguard-rules.pro
 *
 * IMPORTANT: shallow-merge of `config.expo` can replace `extra` and drop
 * `extra.eas.projectId` (EAS then throws "Cannot read properties of undefined (reading 'projectId')").
 * Always deep-merge `extra` / `extra.eas`.
 */
module.exports = ({ config }) => {
  const fromJson = appStatic.expo;
  const fromEval = config?.expo ?? {};

  const merged = {
    ...fromJson,
    ...fromEval,
    android: {
      ...fromJson.android,
      ...fromEval.android,
      package: 'com.pawprintspetservicesltd.p3services',
    },
    extra: {
      ...(fromJson.extra ?? {}),
      ...(fromEval.extra ?? {}),
      eas: {
        ...(fromJson.extra?.eas ?? {}),
        ...(fromEval.extra?.eas ?? {}),
      },
    },
  };
  merged.name = 'P3 Services';

  let extraProguardRules = '';
  try {
    const pro = path.join(__dirname, 'proguard-rules.pro');
    if (fs.existsSync(pro)) {
      extraProguardRules = fs.readFileSync(pro, 'utf8');
    }
  } catch {
    /* keep empty */
  }

  const buildProps = [
    'expo-build-properties',
    {
      android: {
        compileSdkVersion: 35,
        targetSdkVersion: 35,
        minSdkVersion: 24,
        enableMinifyInReleaseBuilds: true,
        enableShrinkResourcesInReleaseBuilds: true,
        ...(extraProguardRules.trim() ? { extraProguardRules } : {}),
        networkInspector: false,
      },
      ios: {
        networkInspector: false,
      },
    },
  ];

  const plugins = [...(fromJson.plugins ?? [])];
  if (!plugins.some((p) => Array.isArray(p) && p[0] === 'expo-build-properties')) {
    plugins.push(buildProps);
  }
  merged.plugins = plugins;

  return { expo: merged };
};
