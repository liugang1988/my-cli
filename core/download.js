// 下载项目
const download = require('download-git-repo')
const ora = require('ora')



function downloadProject(url, dest, options) {
    const spinner = ora('Downloading project...')
    spinner.color = 'green'
    spinner.start()
    //   spinner.text = '资源下载中.....'
    // 下载项目
    download(url, dest, options, (err) => {
        if (err) {
            spinner.fail('Download failed')
            console.error('Error downloading project:', err)
        } else {
            spinner.succeed('Project downloaded successfully')
        }
    })
}

module.exports = downloadProject
