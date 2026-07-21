import React from 'react';
// API *********************************************
/* *************************************************/
import AiAnalizeApi from '../../../api/Ai/AiStatus';
import GetWorkOrderApi from '../../../api/WorkOrder/GetOne';
// COMPONENTS *****************************************
/* ****************************************************/
import AssignToPersonComponent from './components/AssignToPerson';
import AssignTasksComponent from './components/AssignTask';
import AiAssistantComponent from './components/AiAssistantSidebar';
// TOAST **********************************************
/* ****************************************************/
import * as toast from '../../../ui/Toast';
// MUI ************************************************
/* ****************************************************/
import {
  Box,
  Typography,
  Button,
  Modal,
  Divider,
} from '@mui/material';
// MUi Icon *******************************************
/* ****************************************************/
import CancelIcon from '@mui/icons-material/Cancel';
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";

// STYLE MODAL //
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: {
    xs: '90%',
    sm: '70%',
    md: '70%',
  },
  height: '88vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 2,
  borderRadius: 2,
};
//  COMPONENT //
const AiAnalyzeWorkOrderModal = (props) => {
  const { token, id, openModal, setOpenModal } = props;
  // HOOKS FORM *****************************************
  /* ****************************************************/
  // ai states
  const [analyzeSummary, setAnalyzeSummary] = React.useState(null);
  const [analyzeClass, setAnalyzeClass] = React.useState(null);
  const [analyzeTasks, setAnalyzeTasks] = React.useState(null);
  // modal state
  const [workOrder, setWorkOrder] = React.useState(null);
  const [showAiSummary, setShowAiSummary] = React.useState(false);
  // FETCH DATA *************************************
  /* ************************************************/
  // HANDLE CLOSE
  const handleCancel = () => {
    setOpenModal(false);
  };
  // GET WorkOrder
  const getWorkOrder = async () => {
    if (id) {
      try {
        const workOrder = await GetWorkOrderApi(token, id);
        if (workOrder.status === 200) {
          setWorkOrder(workOrder.data);
        } else {
          toast.ErrorNotify(workOrder.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading workOrder:", error);
        setOpenModal(false);
      }
    }
  }
  // GET WorkOrder Analize
  const getWorkOrderAnalize = async () => {
    if (id) {
      try {
        const result = await AiAnalizeApi(token, id);
        if (result.status === 200) {
          setAnalyzeSummary(result?.data?.results[0]);
          setAnalyzeClass(result?.data?.results[2]);
          setAnalyzeTasks(result?.data?.results[1]);
        } else {
          toast.ErrorNotify(result.data.error);
          setOpenModal(false);
        }
      } catch (error) {
        console.error("Error loading result:", error);
        setOpenModal(false);
      }
    }
  }
  // USE EFFECT **************************************
  /* ************************************************/
  React.useEffect(() => {
    getWorkOrderAnalize();
    getWorkOrder();
  }, []);
  // RETURN ****************************************
  /* ***********************************************/
  return (
    <Modal
      open={openModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description">
      <Box sx={style} justifyContent="center" alignItems="center">
        <Box
          sx={{
            display: "flex",
            width: "100%",
            height: "100%",
            overflow: "hidden",
          }}
        >
          <AiAssistantComponent
            open={showAiSummary}
            setOpen={setShowAiSummary}
            analyzeSummary={analyzeSummary}
            analyzeClass={analyzeClass}
            analyzeTasks={analyzeTasks}
          />
          <Box
            sx={{
              flex: 1,
              transition: ".35s",
              overflow: "auto",
              pr: showAiSummary ? 2 : 0,
            }}
          >
            <Box
              sx={{
                p: 2.5,
                display: "flex",
                alignItems: "center",
                gap: 2,

                borderRadius: 3,

                background:
                  "linear-gradient(135deg, #f5f2fb 0%, #ebe6f8 40%, #ddd7f2 100%)",

                border: "1px solid rgba(145,137,197,.18)",
                boxShadow: "0 8px 24px rgba(106,110,191,.08)",
                borderLeft: "6px solid #6a6ebf",
              }}
            >
              <Box flex={1}>
                <Typography
                  fontWeight={700}
                  color="#303030"
                  fontSize={18}
                >
                  مدیریت اجرای درخواست کار
                </Typography>

                <Typography
                  variant="body2"
                  className="mt-1"
                  color="text.secondary"
                >
                  مجری، اولویت و زمان‌بندی اجرای درخواست را تعیین کنید.
                </Typography>
              </Box>

              <Button
                variant="contained"
                startIcon={<AutoAwesomeRoundedIcon />}
                sx={{
                  minWidth: 170,
                  height: 42,
                  borderRadius: 2.5,
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: 14,
                  background:
                    "linear-gradient(135deg,#F59E0B 0%,#F97316 45%,#FB923C 100%)",
                  boxShadow: "0 8px 18px rgba(249,115,22,.28)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg,#D97706 0%,#EA580C 45%,#F97316 100%)",
                    boxShadow: "0 10px 22px rgba(234,88,12,.35)",
                  },
                }}
                onClick={() => setShowAiSummary(!showAiSummary)}
              >
                دستیار هوشمند
              </Button>
            </Box>
            <Divider
              sx={{
                my: 1,
                borderBottomWidth: 2,
                borderColor: "#4c52b2",
              }}
            />
            {/* ===== Form ===== */}
            <AssignToPersonComponent
              token={token}
              workOrder={workOrder}
              showAiSummary={showAiSummary}
              analyzeClass={analyzeClass}
            />
            <AssignTasksComponent
              token={token}
              workOrder={workOrder}
              showAiSummary={showAiSummary}
              analyzeTasks={analyzeTasks}
            />
            <Divider
              sx={{
                my: 1,
                borderBottomWidth: 1,
                borderColor: "#4c52b2",
              }}
            />
            <Box
              sx={{
                p: 1.75,
                display: "flex",
                alignItems: "center",
                justifyContent: "end",
                gap: 1.25,
                borderBottom: "2px solid",
                borderRadius: 3,
                borderColor: "divider",
                background:
                  "linear-gradient(135deg, #f5f2fb 0%, #ebe6f8 40%, #ddd7f2da 100%)",
              }}
            >
              <Button
                variant="contained"
                color="error"
                endIcon={<CancelIcon />}
                onClick={() => {
                  handleCancel();
                }}
                sx={{ borderRadius: 2 }}
              >
                انصراف
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Modal >
  );
};
export default AiAnalyzeWorkOrderModal;