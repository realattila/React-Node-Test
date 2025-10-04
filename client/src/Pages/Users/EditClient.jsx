import { Close } from "@mui/icons-material";
import {
  Autocomplete,
  IconButton,
  MenuItem,
  Modal,
  Select,
  TextField,
} from "@mui/material";
import { produce } from "immer";
import { useEffect, useRef, useState } from "react";
import React from "react";
import { updateUser } from "../../redux/action/user";
import { useDispatch, useSelector } from "react-redux";
import {
  PiHandCoins,
  PiHouseLine,
  PiImage,
  PiImages,
  PiMapPinLine,
  PiNotepad,
  PiRuler,
  PiXLight,
} from "react-icons/pi";
import {
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  DialogActions,
} from "@mui/material";
import { pakistanCities } from "../../constant";
import { CFormSelect } from "@coreui/react";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const FIELD_IS_REQUIRED_TEXT = "This field is required";

const EditClient = ({ open, setOpen }) => {
  /////////////////////////////////////// VARIABLES ///////////////////////////////////////
  const dispatch = useDispatch();
  const {
    currentEmployee: currentClient,
    isFetching,
    error,
  } = useSelector((state) => state.user);
  const initialClientState = {
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    phone: "",
  };

  /////////////////////////////////////// STATES ///////////////////////////////////////
  const [clientData, setClientData] = useState(currentClient);

  const [formErrorState, setFormErrorState] = useState({
    errors: {
      firstName: null,
      lastName: null,
      username: null,
      password: null,
      phone: null,
    },
  });

  const [formStatusState, setFormStatusState] = useState({
    isSubmitted: false,
    isTouched: false,
  });

  /////////////////////////////////////// USE EFFECT ///////////////////////////////////////
  useEffect(() => {
    setClientData(currentClient);
  }, [currentClient]);

  /////////////////////////////////////// FUNCTIONS ///////////////////////////////////////
  const handleSubmit = (e) => {
    let isInvalid = false;
    setFormStatusState({
      isInvalid: false,
      isSubmitted: true,
    });

    e.preventDefault();

    for (const item in clientData) {
      if (formErrorState.errors[item] === undefined) continue;
      if (!clientData[item]) {
        isInvalid = true;
        setFormErrorState(
          produce((draft) => {
            draft.errors[item] = FIELD_IS_REQUIRED_TEXT;
          })
        );
      }
      if (!!clientData[item]) {
        setFormErrorState(
          produce((draft) => {
            draft.errors[item] = null;
          })
        );
      }
    }

    if (isInvalid === false) {
      dispatch(updateUser(currentClient._id, clientData, clientData?.role));
      setClientData(initialClientState);
      setOpen(false);
    }
  };

  const handleInputChange = (field, value) => {
    if (formErrorState.errors[field] === undefined) return;
    if (!value) {
      setFormErrorState(
        produce((draft) => {
          draft.errors[field] = FIELD_IS_REQUIRED_TEXT;
        })
      );
    }
    if (!!value) {
      setFormErrorState(
        produce((draft) => {
          draft.errors[field] = null;
        })
      );
    }
    setFormStatusState((pre) => ({ ...pre, isTouched: true }));
    setClientData((prevFilters) => ({ ...prevFilters, [field]: value }));
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Dialog
      scroll={"paper"}
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      fullWidth="sm"
      maxWidth="sm"
      aria-describedby="alert-dialog-slide-description"
    >
      <DialogTitle className="flex items-center justify-between">
        <div className="text-sky-400 font-primary">Edit Client</div>
        <div className="cursor-pointer" onClick={handleClose}>
          <PiXLight className="text-[25px]" />
        </div>
      </DialogTitle>
      <DialogContent>
        <div className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
          <div className="text-xl flex justify-start items-center gap-2 font-normal">
            <PiNotepad size={23} />
            <span>Client Details</span>
          </div>
          <Divider />
          <table className="mt-4">
            <tr>
              <td className="pb-4 text-lg">First Name </td>
              <td className="pb-4">
                <TextField
                  size="small"
                  fullWidth
                  value={clientData?.firstName ?? ""}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                  error={
                    formErrorState.errors.firstName &&
                    formStatusState.isSubmitted
                  }
                  helperText={
                    formStatusState.isSubmitted
                      ? formErrorState.errors.firstName
                      : undefined
                  }
                />
              </td>
            </tr>
            <tr>
              <td className="pb-4 text-lg">Last Name </td>
              <td className="pb-4">
                <TextField
                  size="small"
                  fullWidth
                  value={clientData?.lastName ?? ""}
                  onChange={(e) =>
                    handleInputChange("lastName", e.target.value)
                  }
                  error={
                    formErrorState.errors.lastName &&
                    formStatusState.isSubmitted
                  }
                  helperText={
                    formStatusState.isSubmitted
                      ? formErrorState.errors.lastName
                      : undefined
                  }
                />
              </td>
            </tr>
            <tr>
              <td className="pb-4 text-lg">User Name </td>
              <td className="pb-4">
                <TextField
                  size="small"
                  fullWidth
                  value={clientData?.username ?? ""}
                  onChange={(e) =>
                    handleInputChange("username", e.target.value ?? "")
                  }
                  error={
                    formErrorState.errors.username &&
                    formStatusState.isSubmitted
                  }
                  helperText={
                    formStatusState.isSubmitted
                      ? formErrorState.errors.username
                      : undefined
                  }
                />
              </td>
            </tr>
            <tr>
              <td className="pb-4 text-lg">Email </td>
              <td className="pb-4">
                <TextField
                  size="small"
                  fullWidth
                  value={clientData?.email ?? ""}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td className="flex items-start pt-2 text-lg">Password </td>
              <td className="pb-4">
                <TextField
                  type="password"
                  value={clientData?.password ?? ""}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                  size="small"
                  fullWidth
                  error={
                    formErrorState.errors.password &&
                    formStatusState.isSubmitted
                  }
                  helperText={
                    formStatusState.isSubmitted
                      ? formErrorState.errors.password
                      : undefined
                  }
                />
              </td>
            </tr>
            <tr>
              <td className="flex items-start pt-2 text-lg">Phone </td>
              <td className="pb-4">
                <TextField
                  type="number"
                  size="small"
                  value={clientData?.phone ?? ""}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  fullWidth
                  error={
                    formErrorState.errors.phone && formStatusState.isSubmitted
                  }
                  helperText={formErrorState.errors.phone}
                />
              </td>
            </tr>
          </table>
        </div>
      </DialogContent>
      <DialogActions>
        <button
          onClick={handleClose}
          variant="contained"
          type="reset"
          className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-500 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] font-thin transition-all"
        >
          Cancel
        </button>
        <button
          disabled={!formStatusState.isTouched}
          onClick={handleSubmit}
          variant="contained"
          className={`bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin`}
        >
          {isFetching ? "Submitting..." : "Submit"}
        </button>
      </DialogActions>
    </Dialog>
  );
};

export default EditClient;
