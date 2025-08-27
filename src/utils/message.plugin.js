export default {
 install: (app, options) => {
  app.config.globalProperties.$message = (html) => M.toast({html})

  const messageFn = (html) => M.toast({html})
  app.provide('messageFn', messageFn)

  const errorDisplayFn = (html) => M.toast({html: `[Ошибка]: ${html}`})

  app.config.globalProperties.$error = errorDisplayFn

  app.provide('errorDisplayFn', errorDisplayFn)
 }
}