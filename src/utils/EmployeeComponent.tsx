import React, { useEffect, useState } from "react";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { Box, Button, Divider, Stack, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import dayjs, { Dayjs } from "dayjs";

import Chip from "@mui/material/Chip";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageListItemBar from "@mui/material/ImageListItemBar";
import ListSubheader from "@mui/material/ListSubheader";
import InfoIcon from "@mui/icons-material/Info";
import { useTranslation } from "react-i18next";
import api from "./Url";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#007FFF",
    color: theme.palette.common.white,
    fontWeight: 700,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const Root = styled("div")(({ theme }) => ({
  width: "100%",
  ...theme.typography.body2,
  color: theme.palette.text.secondary,
  "& > :not(style) ~ :not(style)": {
    marginTop: theme.spacing(5),
  },
}));

interface Props {
  open: boolean;
  onClose: () => void;
  userData: any;
  title: any;
}

function EmployeeComponent({ open, onClose, title }: Props) {
  const [userData, setUserData] = useState<any>([]);

  useEffect(() => {
    vehicleData();
  }, []);

  const vehicleData = () => {
    const collectData = {
      orderby: "",
      pageNo: 0,
      pageSize: 0,
      intnotnullvalue1: 0,
      userId: "",
      str1: "",
      str2: "",
      str3: "",
      str4: "",
      str5: "",
      intvalue1: 0,
      intvalue2: 0,
      intvalue3: 0,
      intvalue4: 0,
      intnotnullvalue2: 0,
      intnotnullvalue3: 0,
      date1: new Date().toISOString(),
      date2:new Date().toISOString(),
      date3: new Date().toISOString(),
      date4: new Date().toISOString(),
      dec1: 0,
      dec2: 0,
      dec3: 0,
      dec4: 0,
      flag: true,
      data: "",
      success: true,
      error: "",
      selectPerindex: 0,
      show: true,
    };
    api.post(`Employee/GetEmployee`, collectData).then((res) => {
      const data = res?.data?.data;

      const user = data.map((item: any) => ({
        empName: item?.empName,
        empCode: item?.empCode,
        empPerAddress: item?.empPerAddress,
        empFatherName: item?.empFatherName,
        empMobileNo: item?.empMobileNo,
        empStatus: item?.empStatus,

        empPanNumber: item?.empPanNumber,
        empAddharNo: item?.empAddharNo,
        empDob: item?.empDob,
        empPincode: item?.empPincode,
        dlno: item?.dlno,
        gender: item?.gender,

        departmentName: item?.departmentName,
        designationName: item?.designationName,
        imageFile: item?.imageFile,
      }));

      setUserData(user);
    });
  };

  const handleClose = () => {
    onClose();
  };

  const { t } = useTranslation();

  return (
    <div>
      <SwipeableDrawer
        anchor="right"
        open={open}
        onClose={() => {}}
        onOpen={() => {}}
        slotProps={{
          backdrop: {
            style: { backgroundColor: "rgba(0, 0, 0, 0.7)" },
          },
        }}
        PaperProps={{
          style: {
            boxShadow: "0px 0px 8px 0px rgba(0,0,0,0.2)",
            backgroundColor: "white",
          },
        }}
        style={{
          zIndex: 1300,
        }}
      >
        <Box sx={{ backgroundColor: "whitesmoke" }}>
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: "absolute",
              left: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            {" "}
            <CloseIcon />
          </IconButton>
          <p
            style={{
              paddingTop: "2vh",
              paddingBottom: "2vh",
              paddingLeft: "10vh",
              //   textAlign: "center",
              fontSize: "20px",
            }}
          >
            {title}
          </p>

          <Divider />
        </Box>

        <Box sx={{ p: 2 }}>
          <TableContainer component={Paper}>
            <Table
              sx={{ minWidth: "60vh", backgroundColor: "#fff", boxShadow: 1 }}
              aria-label="customized table"
            >
              <TableBody>
                {userData[0]?.map((row: any) => (
                  <React.Fragment >
                    <StyledTableRow>
                      <StyledTableCell align="left">
                        {" "}
                        <span style={{ fontWeight: 600 }}>
                          {t("text.EmployeeName")} :
                        </span>{" "}
                        {row.empName}
                      </StyledTableCell>

                      <StyledTableCell
                        colSpan={2}
                        align="left"
                        style={{
                          whiteSpace: "pre-wrap",
                          wordWrap: "break-word",
                        }}
                      >
                        <span style={{ fontWeight: 600 }}>
                          {t("text.EmployeeCode")} :{" "}
                        </span>
                        {row.empCode}
                      </StyledTableCell>
                    </StyledTableRow>

                    <StyledTableRow>
                      <StyledTableCell align="left">
                        {" "}
                        <span style={{ fontWeight: 600 }}>
                          {t("text.empPerAddress")} :
                        </span>{" "}
                        {row.empPerAddress}
                      </StyledTableCell>

                      <StyledTableCell align="left">
                        {" "}
                        <span style={{ fontWeight: 600 }}>
                          {t("text.FatherName")} :{" "}
                        </span>
                        {row.empFatherName}{" "}
                      </StyledTableCell>
                    </StyledTableRow>
                    <StyledTableRow>
                      <StyledTableCell align="left">
                        {" "}
                        <span style={{ fontWeight: 600 }}>
                          {t("text.MobileNo")} :
                        </span>{" "}
                        {row.empMobileNo}
                      </StyledTableCell>

                      <StyledTableCell align="left">
                        {" "}
                        <span style={{ fontWeight: 600 }}>
                          {t("text.Gender")} :
                        </span>{" "}
                        {row.gender}
                      </StyledTableCell>
                    </StyledTableRow>

                    <StyledTableRow>
                      <StyledTableCell align="left">
                        {" "}
                        <span style={{ fontWeight: 600 }}>
                          {t("text.dlno")} :
                        </span>{" "}
                        {row.dlno}
                      </StyledTableCell>

                      <StyledTableCell align="left">
                        <span style={{ fontWeight: 600 }}>
                          {t("text.Status")}:
                        </span>{" "}
                        {row.empStatus}
                        {/* {(row.status === "2" ? <>Issue</> : <>N/A</>)} */}
                      </StyledTableCell>
                    </StyledTableRow>

                    <StyledTableRow>
                      <StyledTableCell align="left">
                        <span style={{ fontWeight: 600 }}>
                          {t("text.PanNumber")} :
                        </span>{" "}
                        {row.empPanNumber}
                      </StyledTableCell>
                      <StyledTableCell align="left">
                        <span style={{ fontWeight: 600 }}>
                          {t("text.AddharNo")} :
                        </span>{" "}
                        {row.empAddharNo}
                      </StyledTableCell>
                    </StyledTableRow>
                    <StyledTableRow>
                      <StyledTableCell align="left">
                        <span style={{ fontWeight: 600 }}>
                          {" "}
                          {t("text.Dob")} :
                        </span>{" "}
                        {dayjs(row.empDob).format(
                          "YYYY-MM-DD"
                        )}
                      </StyledTableCell>
                      <StyledTableCell align="left">
                        <span style={{ fontWeight: 600 }}>
                          {t("text.PinCode")} :
                        </span>{" "}
                        {row.empPincode}
                      </StyledTableCell>
                    </StyledTableRow>

                    <StyledTableRow>
                      <StyledTableCell align="left">
                        <span style={{ fontWeight: 600 }}>
                          {t("text.dlno")} :
                        </span>{" "}
                        {row.dlno}
                      </StyledTableCell>
                      <StyledTableCell align="left">
                        <span style={{ fontWeight: 600 }}>
                          {t("text.DepartmentName")} :
                        </span>{" "}
                        {row.departmentName}
                      </StyledTableCell>
                    </StyledTableRow>

                    <StyledTableRow>
                      <StyledTableCell align="left">
                        <span style={{ fontWeight: 600 }}>
                          {t("text.DesignationName")} :
                        </span>{" "}
                        {row.designationName}
                      </StyledTableCell>
                     
                    </StyledTableRow>
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <br />
          {userData?.length > 0 ? (
            <TableContainer component={Paper}>
              <Table
                sx={{
                  minWidth: "60vh",
                  backgroundColor: "#f4f4f5",
                  boxShadow: 1,
                }}
                aria-label="customized table"
              >
                <TableBody>
                  {userData[0]?.map((row: any) => (
                    <React.Fragment>
                      <StyledTableRow>
                        <StyledTableCell align="center">
                          {" "}
                          <img
                            src={`${row.imageFile}`}
                            //alt={`${row.fileName}`}
                            style={{
                              width: "95%",
                              height: "35vh",
                              alignItems: "center",
                            }}
                          />
                        </StyledTableCell>
                      </StyledTableRow>
                    </React.Fragment>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            "No File Found"
          )}
        </Box>
      </SwipeableDrawer>
    </div>
  );
}

export default EmployeeComponent;
