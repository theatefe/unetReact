import React from 'react';
// API **************************************************
import GetAllWorkOrderByAssetIdApi from '../../../api/WorkOrder/GetAllByAssetId';
// TOAST ************************************************
import * as toast from '../../../ui/Toast';
// MUI **************************************************
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Collapse,
  Paper
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
// MUi Icon **************************************************
import ReportIcon from '@mui/icons-material/BarChartRounded';
// OTHER *******************************************************
import {
  jalaliDate,
} from '../../../helpers/convertDate.helper';
// MODAL LAYOUT ***********************************************
import ModalLayout from '../../../modalLayout/ModalLayout';
// CHART ******************************************************
import WorkorderAreaChart from './../../chart/WorkorderAreaChart';
// redux seters ************************************************

interface RowData {
  id: number;
  title: string;
  statusName: string;
  priorityCode: string;
  assignedByName: string;
  assignedByFamily: string;
  createdAt: string;
  description?: string;
  causeCode?: string;
  problemCode?: string;
  remedyCode?: string;
}

const ReportAssetModal = (props) => {
  const { token, id, openModal, setOpenModal } = props;
  // HOOKS FORM **************************************************
  const [data, setData] = React.useState(null);
  const [stateData, setStateData] = React.useState([]);
  const states = [
    "جدید",
    "در انتظار",
    "در حال انجام",
    "تکمیل شده",
    "بسته شده",
    "رد شده",
  ];
  // GET Report ********************************************
  const getReportsAsset = async () => {
    if (id) {
      try {
        const reports = await GetAllWorkOrderByAssetIdApi(token, id);
        if (reports.status === 200) {
          setData(reports.data);
          // States Report
          const stateData = states.map(state => ({
            name: state,
            value: reports.data.filter(item => item.statusName === state).length,
          }));
          setStateData(stateData);
        } else {
          toast.ErrorNotify(reports.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading reports:", error);
        setOpenModal(false);
      }
    }
  }
  // HANDLE CLOSE *****************************************
  const handleCancel = () => {
    setOpenModal(false);
    setData(null);
  };
  // Fields Constructur *************************************
  function Row({ row }: { row: RowData }) {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <TableRow hover>
          <TableCell width={50}>
            <IconButton size="small" onClick={() => setOpen(!open)}>
              {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </IconButton>
          </TableCell>

          <TableCell>
            <Typography variant="caption">{row.title}</Typography>
          </TableCell>
          <TableCell>
            <Typography variant="caption">{row.statusName}</Typography>
          </TableCell>
          <TableCell>
            <Typography variant="caption">{row.priorityCode}</Typography>
          </TableCell>
          <TableCell>
            <Typography variant="caption">{row.assignedByName + ' ' + row.assignedByFamily}</Typography>
          </TableCell>
          <TableCell>
            <Typography variant="caption">{jalaliDate(row.createdAt)}</Typography>
          </TableCell>
        </TableRow>

        <TableRow>
          <TableCell colSpan={6} sx={{ p: 0 }}>
            <Collapse in={open} timeout="auto" unmountOnExit>
              <Box sx={{ p: 2, bgcolor: "#F8FAFC" }}>
                <Typography variant="caption">
                  توضیحات: {row.description || "-"}
                </Typography>
                <Divider />
                <Typography variant="caption">
                  کد خرابی: {row.problemCode || "-"}
                </Typography>
                <Typography variant="caption">
                  علت خرابی: {row.causeCode || "-"}
                </Typography>
                <Typography variant="caption">
                  اقدام اصلاحی: {row.remedyCode || "-"}
                </Typography>
              </Box>
            </Collapse>
          </TableCell>
        </TableRow>
      </>
    );
  }
  // USE EFFECT **********************************************
  React.useEffect(() => {
    getReportsAsset();
  }, [id]);
  // RETURN **************************************************
  return (
    <ModalLayout
      open={openModal}
      loading={false}
      title={
        id
          ? " گزارش تجهیز"
          : "در انتظار دریافت دیتا ..."
      }
      subtitle="گزارش درخواست کارهای تجهیز را به تفکیک وضعیت مشاهده کنید"
      icon={<ReportIcon />}
      submitText={null}
      onClose={handleCancel}
    >
      <WorkorderAreaChart
        stateData={stateData}
      />
      <Divider
        sx={{
          my: 2,
          height: 2,
          bgcolor: "#4F46E5",
        }}
      />
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: "22px",
          overflow: "hidden",
          border: "1px solid rgba(148,163,184,.18)",
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
          boxShadow: "0 12px 35px rgba(2,6,23,.06)",
          transition: ".3s",

          "&:hover": {
            boxShadow: "0 18px 40px rgba(2,6,23,.08)",
          },
        }}
      >
        <Table>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "#F8FAFC",

                "& th": {
                  borderBottom: "1px solid rgba(148,163,184,.18)",
                  py: 2,
                },
              }}
            >
              <TableCell width={50} />

              <TableCell>
                <Typography
                  fontSize={13}
                  fontWeight={700}
                  color="#334155"
                >
                  عنوان
                </Typography>
              </TableCell>

              <TableCell>
                <Typography
                  fontSize={13}
                  fontWeight={700}
                  color="#334155"
                >
                  وضعیت
                </Typography>
              </TableCell>

              <TableCell>
                <Typography
                  fontSize={13}
                  fontWeight={700}
                  color="#334155"
                >
                  اولویت
                </Typography>
              </TableCell>

              <TableCell>
                <Typography
                  fontSize={13}
                  fontWeight={700}
                  color="#334155"
                >
                  درخواست‌دهنده
                </Typography>
              </TableCell>

              <TableCell>
                <Typography
                  fontSize={13}
                  fontWeight={700}
                  color="#334155"
                >
                  زمان ثبت
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody
            sx={{
              "& .MuiTableRow-root": {
                transition: ".25s",

                "&:hover": {
                  bgcolor: "rgba(99,102,241,.04)",
                },

                "&:last-child td": {
                  borderBottom: "none",
                },
              },

              "& td": {
                borderColor: "rgba(148,163,184,.12)",
                py: 2,
              },
            }}
          >
            {data?.map((row) => (
              <Row
                key={row.id}
                row={row}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>

    </ModalLayout>
  );
};
export default ReportAssetModal;
