import { readdir,readFile } from "node:fs/promises";
import path from "node:path";
import {parseFrontMatter} from "../utils/markdown.js";

export async function generateFilePaths(dir){
  const entries = await readdir(dir, { withFileTypes: true }) 
  return entries.map(entry => entry.name )
}

function isFileNameSameAsSlug(fileName,slug){
  const filenameStripped = fileName.split(".")[0]
  return filenameStripped === slug;
}


export async function generateManifest(dir){
  const entries = await generateFilePaths(dir);
  const metas = []
  for (const e of entries){
    console.log(e)
    const raw = await readFile(`${path.join(dir,e)}`,'utf8'); 
    const { meta } = parseFrontMatter(raw);
    const fileNameSameAsSlug = isFileNameSameAsSlug(e,meta.slug);
    if(!fileNameSameAsSlug){
      throw new Error(`File name "${e}" must match manifest slug name "${meta.slug}"`)
    }
    metas.push(meta)
  }
  return metas
}

