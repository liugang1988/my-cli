// 定义选项
function options(program) {
  program.option('-v, --version', 'output the version number')
  program.option('-f, --framwork <framework>', 'use the framework')
}

module.exports = options
