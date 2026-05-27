// 定义命令
const actions = require('../core/actions')
function commands(program) {
  program.command('create <project> [other...]')
  .alias('crt')
  .description('create a new project')
  .action((project, other, options) => {
    actions(project, options)
  })
}

module.exports = commands