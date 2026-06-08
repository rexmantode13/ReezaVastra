const fs = require('fs')
const path = require('path')

const productsJsPath = path.join(__dirname, 'src', 'data', 'products.js')
const publicDir = path.join(__dirname, 'public')

let productsContent = fs.readFileSync(productsJsPath, 'utf8')

// Find all unique images in public
const files = fs.readdirSync(publicDir)

files.forEach(file => {
  if (file.endsWith('.jpeg') || file.endsWith('.jpg') || file.endsWith('.png')) {
    let newName = file.replace(/[^a-zA-Z0-9.-]/g, '-').toLowerCase()
    // replace multiple dashes with single dash
    newName = newName.replace(/-+/g, '-')
    // remove leading/trailing dashes
    newName = newName.replace(/^-+|-+$/g, '')
    // fix extension
    newName = newName.replace('-jpeg', '.jpeg').replace('-jpg', '.jpg').replace('-png', '.png')

    if (newName !== file) {
      console.log(`Renaming: "${file}" -> "${newName}"`)
      try {
        fs.renameSync(path.join(publicDir, file), path.join(publicDir, newName))
        // Replace in products.js. We need to be careful with exact matches.
        // It's usually like image: '/file name.jpeg'
        const regex = new RegExp(`'/${file.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}'`, 'g')
        productsContent = productsContent.replace(regex, `'/${newName}'`)
      } catch (err) {
        console.error(`Failed to rename ${file}`, err)
      }
    }
  }
})

fs.writeFileSync(productsJsPath, productsContent)
console.log('Sanitization complete!')
