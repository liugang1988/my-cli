const inquirer = require('inquirer')
const fs = require('fs')
const path = require('path')
// 定义操作
const downloadProject = require('./download')
function actions(project, options) {
  console.log(project)
  console.log(options)
  inquirer.prompt([
    {
      type: 'input',
      name: 'name',
      message: 'What is the name of your project?',
      default: project
    },
    {
      type: 'list',
      name: 'framework',
      message: 'What framework do you want to use?',
      choices: ['react', 'vue', 'angular'],
      default: options.framework
    },
  ])
  .then((answers) => {
    console.log(answers)
    const dest = answers.name || project || 'my-project'
    
    // 检查目录是否已存在
    if (fs.existsSync(dest)) {
      inquirer.prompt([
        {
          type: 'confirm',
          name: 'overwrite',
          message: `Directory ${dest} already exists. Overwrite?`,
          default: false
        }
      ]).then(res => {
        if (res.overwrite) {
          // 如果选择覆盖，删除原目录（简单实现：递归删除）
          fs.rmSync(dest, { recursive: true, force: true })
          executeDownload(dest)
        } else {
          console.log('Download cancelled.')
        }
      })
    } else {
      executeDownload(dest)
    }
  })
}

function executeDownload(dest) {
  // 使用标准的 github:owner/repo 格式，并移除 clone: true 以使用更稳定的 HTTP 下载方式
  // 这样可以避免本地 Git 环境导致的 checkout 失败问题
  downloadProject(`github:liugang1988/my-favorites`, dest, {
    clone: false,
  })
}

module.exports = actions