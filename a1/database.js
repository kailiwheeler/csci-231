import DatabaseError from './databaseError.js';

const users = [];

export function addUser(user){
    if ( (user === null) || (typeof user != 'object')){
        throw new DatabaseError('addUser', 'invalid user', 400);
    }
    if( typeof user.username != 'string' || user.username.trim() === ''){
        throw new DatabaseError('addUser', 'invalid username', 400);
    }
    if( typeof user.password != 'string' || user.password.trim() === ''){
        throw new DatabaseError('addUser', 'invalid password', 400);
    }
    if( users.some( use => use.username === user.username)){
        throw new DatabaseError('addUser', 'username already exists', 400);
    }
    users.push(user);
}

export function setPassword(username, password){
    if( typeof username != 'string' || username.trim() === ''){
        throw new DatabaseError('setPassword', 'invalid username', 400);
    }
    if( typeof password != 'string' || password.trim() === ''){
        throw new DatabaseError('setPassword', 'invalid password', 400);
    }
    const val = users.find( use => use.username === username);
    if(val === undefined){
        throw new DatabaseError('setPassword', 'user does not exist', 400);
    } else {
        val.password = password;
    }
}

export function getUser(username){
    if( typeof username != 'string' || username.trim() === ''){
        throw new DatabaseError('getUser', 'invalid username', 400);
    }
    const val = users.find ( use => use.username === username);
    if (!val){
        throw new DatabaseError('getUser', 'user does not exist', 400);
    } else {
        return val;
    }
}

export function deleteUser(username){
    if( typeof username != 'string' || username.trim() === ''){
        throw new DatabaseError('getUser', 'invalid username', 400);
    }
    const val = users.findIndex ( use => use.username === username);
    if (val === -1){
        throw new DatabaseError('getUser', 'user does not exist', 400);
    } else {
        users.splice(val, 1);
    }
}

export function getAllUsers(){
    return users;
}