import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import '@mdi/font/css/materialdesignicons.css'

export default createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        colors: {
          primary: '#3b82f6',
          premium: '#0ea5e9',
          secondary: '#8b5cf6',
          accent: '#f59e0b',
          error: '#ef4444',
          info: '#3b82f6',
          success: '#22c55e',
          warning: '#eab308'
        }
      }
    }
  }
})