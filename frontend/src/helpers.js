
/*
 * @param {HTMLElement} htmlElement - the element within which the `{{templateVariables}}` live
 * @param {{ [string]: string }}: the key-value pairs, where keys are the template variable names and the values are the values to populate the slots with
 * */
export function fillTemplateVariables(htmlElement,slots){
  console.log('htmlElement',htmlElement)
  return htmlElement.replace(/\{\{([A-Za-z0-9_]+)\}\}/g, (_,name) => {
    const value = slots[name];
    if (value === null) throw new Error(`Missing HTML slots {{${name}}}`);
  return value
  })
}
