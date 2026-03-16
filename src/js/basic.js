export default class Validator {
   
  validateUsername (name){
    const regex  = new RegExp("^(?!.*\\d{4})[A-Za-z][A-Za-z0-9_-]*[A-Za-z]$");
    return regex.test(name);
  }

}


