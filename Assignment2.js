//Assignment2

const path = require("path")

//------------------------------1-------------------------------

function logFileAndDir()
{
    // console.log("File:",__filename);
    // console.log("Dir:",__dirname);
    console.log({
        File:__filename,
        Dir:__dirname
    });
}

// logFileAndDir()

//------------------------------2-------------------------------


function returnFileName(str)
{
  return path.basename(str);
}

// console.log(returnFileName('c:\\Users\\aisha\\OneDrive - Faculty of Computer and Information Sciences (Ain Shams University)\\Desktop\\Assignment2.js'))


//------------------------------3-------------------------------


function buildPath(pathobj)
{
  return path.format(pathobj);
}

// console.log(buildPath({
//     dir:"c/mycomputer",
//     base:"file.txt"
// }));


//------------------------------4-------------------------------


function returnExtName(filePath)
{
    return path.extname(filePath)

}
// console.log(returnExtName('file.txt'))


//------------------------------5-------------------------------


function parsePath(pathh)
{
 const parsed= path.parse(pathh);
    return ({
        Name:parsed.name,
        Ext:parsed.ext
    });
}

// console.log(parsePath('/home/user/file.txt'))


//------------------------------6-------------------------------


function checkAbsolute(patth)
{
    return path.isAbsolute(patth)
}

// console.log(checkAbsolute('/home/user/file.txt'))


//------------------------------7-------------------------------


function joinSeg(...patth)
{
    return path.join(...patth)
}

// console.log(joinSeg("src","components", "App.js"))


//------------------------------8-------------------------------



function resolvePath(patth)
{
    return path.resolve(patth)
}

// console.log(resolvePath('./index.js'))


//------------------------------9-------------------------------



function joinPath(path1,path2)
{
    return path.join(path1,path2)
}

// console.log(joinPath('/folder1',' folder2/file.txt'))


//------------------------------10-------------------------------

const fs = require("fs")
function deleteFile(filePath)
{
    fs.unlink(filePath,(err)=>
    {
        if(err){
            console.log("Error",err);}
            const fileName = path.basename(filePath);
            console.log(`The ${fileName} is deleted.`);
    })
}

// deleteFile('/java.js')


//------------------------------11-------------------------------

// const fs = require("fs");

function createFolder(folderPath) {
  fs.mkdirSync(folderPath);
  console.log("Success");
}

// createFolder("myFolder");


//------------------------------12-------------------------------

const EventEmitter = require('events');
function startEvent()
{
    const emitter = new EventEmitter();
    emitter.on("start",()=>{
        console.log("Welcome event triggered!")
    })

    return emitter;
}

const myStartEvent = startEvent();

// myStartEvent.emit("start")


//------------------------------13-------------------------------


function loginEvent()
{
    const emitter = new EventEmitter();
    emitter.on("login",(username)=>{
        console.log(`User logged in: ${username}`)
    })

    return emitter;
}

const myloginEvent = loginEvent();

// myloginEvent.emit("login",'Aisha')


//------------------------------14-------------------------------

function readFile(filePath)
{

const content = fs.readFileSync(filePath,"utf-8")
console.log("the file content =>",content)
}

//  readFile('./text.js')


//------------------------------15-------------------------------

function writeAsyn(filePath,content){
    fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.log("Error:", err);
      return;
    }
  });

}

// writeAsyn('./text.js',"write h")


//------------------------------16-------------------------------


function checkExistence(path) {
 return fs.existsSync(path);
}

// console.log(checkExistence("./text.js"));


//------------------------------17-------------------------------

const os = require("os")

function getSystemInfo() {
  const info = {
    Platform: os.platform(),
    Arch: os.arch()
  };

  return info;
}

// console.log(getSystemInfo()); 
