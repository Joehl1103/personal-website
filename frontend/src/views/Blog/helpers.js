import { BLOG_STRING_DATE_REGEX } from "../../constants.js";

/* @param {string}: a string in the format "MM/DD/YYYY"
 * @returns {Date}
 * */
function parseDate(dateStrg){
  if(!BLOG_STRING_DATE_REGEX.test(dateStrg)){
    throw new Error('Date must be in the format of MM/DD/YYYY');
  }
  const split = dateStrg.split(/\//)
  if(split.length !== 3){
    throw new Error(`Something went wrong with splitting '${dateStrg}' along \`/\``)
  }
  return new Date(split[2],split[0],split[1])
}

export {
  parseDate
}
