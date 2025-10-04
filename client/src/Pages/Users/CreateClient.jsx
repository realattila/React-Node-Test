import React, { useRef, useState } from "react";
import { produce } from "immer";

import { useDispatch, useSelector } from "react-redux";
import { createClient } from "../../redux/action/user";
import { useNavigate } from "react-router-dom";
import Topbar from "./Topbar";
import {
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  DialogActions,
  TextField,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { PiNotepad, PiXLight } from "react-icons/pi";
import { CFormSelect } from "@coreui/react";
import { pakistanCities } from "../../constant";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const FIELD_IS_REQUIRED_TEXT = "This field is required";

const CreateClient = ({ open, setOpen, scroll }) => {
  //////////////////////////////////////// VARIABLES /////////////////////////////////////
  const { isFetching } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const initialClientState = {
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    phone: "",
    email: "",
  };

  //////////////////////////////////////// STATES /////////////////////////////////////
  const [clientData, setClientData] = useState(initialClientState);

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
    isTouche: false,
  });
  //////////////////////////////////////// USE EFFECTS /////////////////////////////////////

  //////////////////////////////////////// FUNCTIONS /////////////////////////////////////
  const handleSubmit = (e) => {
    let isInvalid = false;

    setFormStatusState({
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
      dispatch(createClient(clientData, setOpen));
      setClientData(initialClientState);
    }
  };

  const handleChange = (field, value) => {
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
    setClientData(initialClientState);
  };

  return (
    <div>
      <Dialog
        scroll={scroll}
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        fullWidth="sm"
        maxWidth="sm"
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle className="flex items-center justify-between">
          <div className="text-sky-400 font-primary">Add New Client</div>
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
                    value={clientData.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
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
                    value={clientData.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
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
                    value={clientData.username}
                    onChange={(e) => handleChange("username", e.target.value)}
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
                    placeholder="Optional"
                    value={clientData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                  />
                </td>
              </tr>
              <tr>
                <td className="flex items-start pt-2 text-lg">Password </td>
                <td className="pb-4">
                  <TextField
                    type="password"
                    value={clientData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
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
                    value={clientData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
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
            disabled={!formStatusState.isTouche}
            onClick={handleSubmit}
            variant="contained"
            className={`bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin`}
          >
            {isFetching ? "Submitting..." : "Submit"}
          </button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CreateClient;
