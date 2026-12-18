import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir:'./tests',
  timeout:60000,
  workers:2,
  reporter:[['list'],['html',{open:'never'}]],
  use:{
    baseURL:process.env.BASE_URL || 'http://127.0.0.1:3111',
    browserName:'chromium', channel:process.env.PLAYWRIGHT_CHANNEL || 'chrome',
    viewport:{width:1440,height:900}, locale:'tr-TR', reducedMotion:'reduce', trace:'retain-on-failure'
  },
  projects:[
    {name:'desktop',testIgnore:/firebase\.spec\.ts/},
    {name:'firebase',testMatch:/firebase\.spec\.ts/,use:{baseURL:process.env.FIREBASE_WEB_URL || 'http://127.0.0.1:3112'}}
  ]
})
