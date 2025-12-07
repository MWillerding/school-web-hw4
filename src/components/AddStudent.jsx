//Matt Willerding
//HW5
//AddStudent.jsx
//12/7/2025

//Provides interface and logic for creating new student records in database.
//renders dialog window w/ input for student records
//constructs POST request to backend
//accepts fetchStudents prop to update student table after an update

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import axios from 'axios';
import { useState } from 'react';
import { API_URL } from "../api/studentAPI";
import AddStudentDialogContent from './AddStudentDialogContent';


//receives fetchStudents to refresh the table
function AddStudent({ fetchStudents }) {
    const [open, setOpen] = useState(false);
    const [student, setStudent] = useState({
        studentId: '', name: '', major: '', year: 0
    });

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleChange = (event) => {
        setStudent({ ...student, [event.target.name]: event.target.value });
    }


    //create operation
    const addStudent = async (student) => {
        const token = sessionStorage.getItem("jwt");

        await axios.post(`${API_URL}`, student, { //send POST request w/ auth. header
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            }
        });

        fetchStudents(); // fetch function to update UI
    };

    const handleSave = () => {
        addStudent(student);
        setStudent({ studentId: '', name: '', major: '', year: 0 });
        handleClose();
    }

    return (
        <>
            <Button data-testid="add-student-button"
                sx={{ textTransform: 'none' }}
                style={{ backgroundColor: '#156082', color: 'white' }}
                onClick={handleClickOpen}>
                Add Student
            </Button>
            <Dialog data-testid="add-student-dialog" open={open} onClose={handleClose}>
                <DialogTitle>New Student</DialogTitle>
                <AddStudentDialogContent student={student} handleChange={handleChange} />
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button data-testid="add-student-save" onClick={handleSave}>Save</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default AddStudent;