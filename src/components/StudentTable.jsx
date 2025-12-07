//Matt Willerding
//11/09/2025
//StudentTable.jsx
//This is the parent component that manages the project's data/logic. It's responsible for fetching 
// and storing the data from school-api backend, stores user search in 'query', diplays UI, and filters 
//search query before passing it to the data grid. Also handles delete requests and passes data to its
//children components to add or edit students.

import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { DataGrid } from '@mui/x-data-grid';
import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../api/studentAPI";
import AddStudent from "./AddStudent";
import EditStudent from "./EditStudent";
import "./StudentTable.css";
import SearchBox from "./SearchBox";

import Button from '@mui/material/Button';


//accepts on onLogout prop for global logout.
function StudentTable({ onLogout }) {
  const [students, setStudents] = useState([]) ;
  const [query, setQuery] =  useState('');  //new state to store user's search query
  const handleQueryChange =(event) =>  //handler function that updates query state with any change
  {
    setQuery(event.target.value);

  };
    //secure read operation
    const fetchStudents = async () => {
        // retrieve token generated during login
        const token = sessionStorage.getItem("jwt");

        // attach it to the header with authorization key .
        //AuthenicationFilter on the backend specifically looks for this header
        const response = await axios.get(`${API_URL}`, {
            headers: { 'Authorization': token }
        });

        setStudents(response.data);


    };

    //delete operation
    const deleteStudent = async (studentId) => {
        const token = sessionStorage.getItem("jwt"); //retrieve token
        //send delete request w/ token
        await axios.delete(`${API_URL}/${studentId}`, {
            headers: { 'Authorization': token }
        });
        //refresh table data
        fetchStudents();
    };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleClickDelete = (studentId) => {
    deleteStudent(studentId);
  }

  const columns = [
    { field: 'studentId', headerName: 'Student ID', width: 120, headerAlign: 'center', align: 'center', headerClassName: 'custom-header' },
    { field: 'name', headerName: 'Name', width: 180, headerAlign: 'center', align: 'center', headerClassName: 'custom-header' },
    { field: 'major', headerName: 'Major', width: 180, headerAlign: 'center', align: 'center', headerClassName: 'custom-header' },
    { field: 'year', headerName: 'Year', width: 80, headerAlign: 'center',    align: 'center', headerClassName: 'custom-header'  },
    {
      field: 'edit',
      headerName: '',
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      headerClassName: 'custom-header',
      headerAlign: 'center' ,
      align: 'center',
        //pass 'fetchStudents' down so child can refresh table after edits
      renderCell: (params) =>
        <EditStudent studentData={params.row} fetchStudents={fetchStudents } />
    },
    {
      field: 'delete',
      headerName: '',
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      headerClassName: 'custom-header',
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) => (
        <Tooltip data-testid={`delete-button-row-${params.row.studentId}`} title="Delete Student">
          <IconButton aria-label="delete" size="small" onClick={() => handleClickDelete(params.row.studentId)}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      ),
    },

  ];


  // Filter logic to run on every render. Creates new array by filtering
  // original students state based on current query state
const filteredStudents = students.filter(student => {
    const queryLower = query.toLowerCase();

    //  Check Student ID, Name, and Major against query state
    return (
        student.studentId.toString().toLowerCase().includes(queryLower) ||
        student.name.toLowerCase().includes(queryLower) ||
        student.major.toLowerCase().includes(queryLower)
    );
});



    return (
        <div className="bg-container">
            <div className="tbl-container">

                <div style={{ display: 'flex', justifyContent: 'center', margin: '10px 0' }}>
                    <SearchBox query={query} handleChange={handleQueryChange} />
                </div>

                <div className="btn-container">
                    <AddStudent fetchStudents={fetchStudents}/>

                    {/* add the signout button  */}
                    <Button
                        variant="outlined"
                        color="error"
                        style={{ marginLeft: '10px' }}
                        onClick={onLogout}
                    >
                        Sign Out
                    </Button>
                </div>





          
        <DataGrid data-testid="student-table"
        rows={filteredStudents} //change row prop so it uses filteredStudents array
          columns={columns}
          disableRowSelectionOnClick={true}
          getRowId={row => row.studentId}
          
          getRowClassName={(params) =>
            params.indexRelativeToCurrentPage % 2 === 0 ? 'hot' : 'cold'
          }
          sx={{
            boxShadow: 2,
            '& .MuiDataGrid-cell:hover': {
              color: 'primary.main',
            },
            '& .cold': {
              backgroundColor: '#e7f0f7',
              color: 'black',
            },
            '& .hot': {
              backgroundColor: '#ccdfef',
              color: 'black',
            },
          }}
        />
      </div>
    </div>
  );
}

export default StudentTable;