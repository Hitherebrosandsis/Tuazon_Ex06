import mongoose from 'mongoose';

await mongoose.connect("mongodb://127.0.0.1:27017/ICS");
console.log("\nConnected to the database..");

const Student = mongoose.model('Student',{
    stdnum : Number,
    fname: String,
    lname: String,
    age: Number
});

//POST////////////////////////////////////////////////////////////////////////
const saveStudent = async (req,res) => {//DONE
    try {
        await (new Student(req.body)).save();
        // print object true
        res.send({inserted:true});
    } catch (err) {
        // print object false
        res.send({inserted:false});
    } finally {
    }
}

const update = async (req,res) => {//DONE
    res.send(await Student.updateOne(
        {fname: req.body.fname},
        {$set: {lname: "Parker"}}
    ));
}

const removeUser = async (req,res) => {//DONE
    res.send(await Student.deleteOne({stdnum: req.body.stdnum}));
}

const removeAllUser = async (req,res) => {//DONE
    res.send(await Student.deleteMany({}));
}
//////////////////////////////////////////////////////////////////////////////

//GET/////////////////////////////////////////////////////////////////////////
const user = async (req,res) => {//DONE
    res.send(await Student.find({stdnum: req.query.stdnum}));
}

const members = async (req,res) => {//DONE
    res.send(await Student.find({}));
}
//////////////////////////////////////////////////////////////////////////////

const homepage = (req, res) => {
    res.send('Welcome to the Homepage');
}

export {homepage, saveStudent, update, removeUser, removeAllUser, user, members}

