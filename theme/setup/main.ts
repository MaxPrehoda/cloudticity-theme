import { defineAppSetup } from '@slidev/types'

export default defineAppSetup(({ app, router }) => {
  // App setup logic here
  
  // Add global properties
  app.config.globalProperties.$theme = {
    name: 'cloudticity-theme',
    version: '1.0.0'
  }
  
  // You can add router navigation guards
  router.beforeEach((to, from, next) => {
    // Add any route-specific logic here
    next()
  })
  
  // Add global components or plugins if needed
  // app.use(SomePlugin)
})