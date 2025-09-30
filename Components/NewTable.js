import * as React from "react";
import PropTypes from "prop-types";
import { alpha } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import DeleteIcon from "@mui/icons-material/Delete";
import FilterListIcon from "@mui/icons-material/FilterList";
import { visuallyHidden } from "@mui/utils";
import { useDispatch, useSelector } from "react-redux";
// import { deleteInitialCase } from "@/store/Action/Authentication";
import EditIcon from '@mui/icons-material/Edit';
import { deleteMedicine } from "@/Store/Action/Auth";

function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

function getComparator(order, orderBy) {
  return order === "desc"
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

function stableSort(array, comparator) {
  const stabilizedThis = array?.map((el, index) => [el, index]);
  stabilizedThis?.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) {
      return order;
    }
    return a[1] - b[1];
  });
  return stabilizedThis?.map((el) => el[0]);
}

const headCells = [
  {
    id: "Code",
    numeric: false,
    disablePadding: true,
    label: "Code",
  },
  {
    id: "Item Name",
    numeric: false,
    disablePadding: false,
    label: "Item Name",
  },
  {
    id: "KOM",
    numeric: false,
    disablePadding: false,
    label: "KOM",
  },
  {
    id: "I/U",
    numeric: true,
    disablePadding: false,
    label: "I/U",
  },
  {
    id: "Expire Date",
    numeric: true,
    disablePadding: false,
    label: "Expire Date",
  },
  {
    id: "Qty",
    numeric: true,
    disablePadding: false,
    label: "Qty",
  },
  {
    id: "M.R.P.",
    numeric: true,
    disablePadding: false,
    label: "M.R.P.",
  },
  {
    id: "Company",
    numeric: true,
    disablePadding: false,
    label: "Company",
  },
  {
    id: "Person Name",
    numeric: true,
    disablePadding: false,
    label: "Person Name",
  },
];

function EnhancedTableHead(props) {
  const {
    order,
    orderBy,
    onRequestSort,
  } = props;

  const createSortHandler = (property) => (event) => {
    console.log(property,470);
    console.log(event,470);
    onRequestSort(property);
  };
  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
          {/* <Checkbox
            color="primary"
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
            
          /> */}
        </TableCell>
        {headCells.map((headCell) => (
          <TableCell
          key={headCell.id}
          align="center"
          padding={headCell.disablePadding ? "none" : "normal"}
          sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
     active={orderBy === headCell.id}
     direction={orderBy === headCell.id ? order : "asc"}
     onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === "desc" ? "sorted descending" : "sorted ascending"}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  onRequestSort: PropTypes.func.isRequired,
  order: PropTypes.oneOf(["asc", "desc"]).isRequired,
  orderBy: PropTypes.string.isRequired,
};



export default function EnhancedTable({ data }) {
  console.log(data,552);
  const [order, setOrder] = React.useState("asc");
  const [orderBy, setOrderBy] = React.useState("Code");
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(0);
  const [dense, setDense] = React.useState(false);
  const [rowsPerPage, setRowsPerPage] = React.useState(data?.length);
  const [selectedId, setselectedId] = React.useState("");
const [open, setOpen] = React.useState(false);
const [editdata, seteditdata] = React.useState("");

const handleRequestSort = (property) => {
  const isAsc = orderBy === property && order === "asc";
  setOrder(isAsc ? "desc" : "asc");
  setOrderBy(property);
}

// Sorting logic
const sortedData = React.useMemo(() => {
  if (orderBy) {
    const comparator = (a, b) => {
      if (order === "asc") {
        return a[orderBy] < b[orderBy] ? -1 : 1;
      } else {
        return b[orderBy] < a[orderBy] ? -1 : 1;
      }
    };
    return [...data].sort(comparator);
  } else {
    return data;
  }
}, [data, order, orderBy]);
  const handelEdit = ()=>{
   setOpen(true)
  const filteredData = data?.filter((info)=>{
   if(info._id === selectedId){
      return info._id
    }
  })
  seteditdata(filteredData)
  }


  function EnhancedTableToolbar(props) {
    const { numSelected } = props;
  console.log(props,470);
    return (
      <Toolbar
        sx={{
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
          ...(numSelected > 0 && {
            bgcolor: (theme) =>
              alpha(
                theme.palette.primary.main,
                theme.palette.action.activatedOpacity
              ),
          }),
        }}
      >
        {numSelected > 0 ? (
          <Typography
            sx={{ flex: "1 1 100%" }}
            color="inherit"
            variant="subtitle1"
            component="div"
          >
            {numSelected} selected
          </Typography>
        ) : (
          <Typography
            sx={{ flex: "1 1 100%" }}
            variant="h6"
            id="tableTitle"
            component="div"
          >
            Medicine Name
          </Typography>
        )}
  
        {numSelected > 0  ? (
          <>
          <Tooltip title="Delete">
            <IconButton>
              <DeleteIcon onClick={handelDelete} />
            </IconButton>
          </Tooltip>
           <Tooltip title="Edit">
           <IconButton>
             <EditIcon onClick={handelEdit} />
           </IconButton>
         </Tooltip>
          </>
        ) : (
          <Tooltip title="Filter list">
            <IconButton>
              <FilterListIcon />
            </IconButton>
          </Tooltip>
        )}
      </Toolbar>
    );
  }
  EnhancedTableToolbar.propTypes = {
    numSelected: PropTypes.number.isRequired,
  };
  const dispatch = useDispatch()
  const handelDelete = ()=>{
   
    dispatch(deleteMedicine(selectedId))
    setSelected("")
}
  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n.name);
      setSelected(newSelected);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, name) => {
    const selectedIndex = selected.indexOf(name);
    let newSelected = [];
    console.log(name,123);
    if (selectedIndex === -1) {
      newSelected = newSelected.concat(name); // Select the new item only
    }
    setselectedId(name);
    setSelected(newSelected);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value));
    setPage(0);
  };
 
  const handleChangeDense = (event) => {
    setDense(event.target.checked);
  };

  const isSelected = (name) => selected.indexOf(name) !== -1;

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  const visibleRows = React.useMemo(
    () =>
      stableSort(data, getComparator(order, orderBy))?.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [order, orderBy, page, rowsPerPage]
  );

  return (
  <>
    <Box sx={{ width: "100%" }} className="mt-8 ">
      <Paper sx={{ width: "100%", mb: 2 }} className="shadow-md border-2">
        <EnhancedTableToolbar  numSelected={selected.length} />
        <TableContainer >
          <Table
            sx={{ minWidth: 750 }}
            aria-labelledby="tableTitle"
            size={dense ? "small" : "medium"}
          >
            <EnhancedTableHead
              numSelected={selected.length}
              order={order}
              orderBy={orderBy}
              onSelectAllClick={handleSelectAllClick}
              onRequestSort={handleRequestSort}
              rowCount={data?.length}
            />
            <TableBody>
              {data?.map((row, index) => {
                const isItemSelected = isSelected(row._id);
                const labelId = `enhanced-table-checkbox-${index}`;

                return (
                  
                  <TableRow
                    hover
                    onClick={(event) =>
                      handleClick(event, row._id)
                    }
                    role="checkbox"
                    aria-checked={isItemSelected}
                    tabIndex={-1}
                    key={row.applicationnumber}
                    selected={isItemSelected}
                    sx={{ cursor: "pointer" }}
                  >
                    <TableCell padding="checkbox">
                      <Checkbox
                        color="primary"
                        checked={isItemSelected}
                        inputProps={{
                          "aria-labelledby": labelId,
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      {row?._id}
                    </TableCell>
                    <TableCell align="center">{row?.itemName}</TableCell>
                    <TableCell align="center">{row?.kom}</TableCell>
                    <TableCell align="center">{row?.stock}</TableCell>
                    <TableCell align="center">{row?.expire}</TableCell>
                    <TableCell align="center">{row?.iu}</TableCell>
                    <TableCell align="center">{row?.mrp}</TableCell>
                    <TableCell align="center">{row?.company}</TableCell>
                    <TableCell align="center">{row?.salesPerson}</TableCell>
                  </TableRow>
                );
              })}
              {emptyRows > 0 && (
                <TableRow
                  style={{
                    height: (dense ? 33 : 53) * emptyRows,
                  }}
                >
                  <TableCell colSpan={6} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={data?.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
      <FormControlLabel
        control={<Switch checked={dense} onChange={handleChangeDense} />}
        label="Dense padding"
      />
    </Box>
    {/* <EditInitialCase open={open} setOpen={setOpen} data={editdata}/> */}
  </>

  );
}
