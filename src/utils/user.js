function env(name, default_val = '') {
    return process.env[name] || default_val;
}
function normalizeDob(dob){
    return (dob || '').replace(/[^0-9]/g, ''); //dd/mm/yyyy → ddmmyyyy
}

function buildUserId(name, dob){
    const fullName = (name || env('FULL_NAME', "Darshan")).trim().toLowerCase().replace(/\s+/g, '_');
    const dobStr = normalizeDob(dob || env('DOB'));
    return `${fullName}_${dobStr}`;
}

function getEmail(){
    return env('EMAIL', "darshan.odedara@gmail.com");
}

function getRoll(){
    return env('ROLL_NUMBER', "22BCE5072");
}

module.exports = { buildUserId, getEmail, getRoll };