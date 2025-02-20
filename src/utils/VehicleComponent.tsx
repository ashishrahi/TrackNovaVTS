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
import React, { useEffect, useState } from "react";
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

  itemId: any;
 
}

function VehicleComponent({ open, onClose, itemId}: Props) {
  const [userData, setUserData] = useState<any>([]);

  console.log('ItemId',itemId);

  useEffect(() => {
    vehicleData();
  }, [itemId]);

  const vehicleData = () => {
    const collectData = {
      itemmasterid: -1,
    };
    api.post(`ItemMaster/GetItemMaster`, collectData).then((res) => {
      const data = res.data.data;

      console.log('ItemData',data);

      const user = data?.map((item: any) => ({
        vehicleNo: item?.vehicleNo,
        itemName: item?.itemName,
        departmentName: item?.departmentName,
        simCompany: item?.simCompany,
        simNo: item?.simNo,
        vehicleWeight: item?.vehicleWeight,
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
            {/* {title} */}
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
                          {t("text.vehicleNo")} :
                        </span>{" "}
                        {row.vehicleNo}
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
                          {t("text.ItemName")} :{" "}
                        </span>
                        {row.itemName}
                      </StyledTableCell>
                    </StyledTableRow>

                    <StyledTableRow>
                      <StyledTableCell align="left">
                        {" "}
                        <span style={{ fontWeight: 600 }}>
                          {t("text.DepartmentName")} :
                        </span>{" "}
                        {row.departmentName}
                      </StyledTableCell>

                      <StyledTableCell align="left">
                        {" "}
                        <span style={{ fontWeight: 600 }}>
                          {t("text.simCompany")} :{" "}
                        </span>
                        {row.simCompany}{" "}
                      </StyledTableCell>
                    </StyledTableRow>
                    <StyledTableRow>
                      <StyledTableCell align="left">
                        {" "}
                        <span style={{ fontWeight: 600 }}>
                          {t("text.simNo")} :
                        </span>{" "}
                        {row.simNo}
                      </StyledTableCell>

                      <StyledTableCell align="left">
                        {" "}
                        <span style={{ fontWeight: 600 }}>
                          {t("text.vehicleWeight")} :
                        </span>{" "}
                        {row.vehicleWeight}
                      </StyledTableCell>
                    </StyledTableRow>
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <br />
        </Box>
      </SwipeableDrawer>
    </div>
  );
}

export default VehicleComponent;
