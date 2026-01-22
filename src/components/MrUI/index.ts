import MrButton from "./MrButton";
import MrButtonGroup from "./MrButtonGroup";
import MrCheckbox from "./MrCheckbox";
import MrCheckboxGroup from "./MrCheckboxGroup";
import MrCol from "./MrCol";
import MrDatePicker from "./MrDatePicker";
import MrForm from "./MrForm";
import MrFormItem from "./MrFormItem";
import MrInput from "./MrInput";
import MrInputNumber from "./MrInputNumber";
import MrOption from "./MrOption";
import MrPopover from "./MrPopover";
import MrRadio from "./MrRadio";
import MrRadioGroup from "./MrRadioGroup";
import MrRow from "./MrRow";
import MrSelect from "./MrSelect";
import MrSwitch from "./MrSwitch";
import MrTimePicker from "./MrTimePicker";
import MrCascader from "./MrCascader";
import MrTransfer from "./MrTransfer";

const install = Vue => {
  Vue.component("mr-button", MrButton);
  Vue.component("mr-checkbox", MrCheckbox);
  Vue.component("mr-checkbox-group", MrCheckboxGroup);
  Vue.component("mr-date-picker", MrDatePicker);
  Vue.component("mr-form", MrForm);
  Vue.component("mr-form-item", MrFormItem);
  Vue.component("mr-input", MrInput);
  Vue.component("mr-input-number", MrInputNumber);
  Vue.component("mr-option", MrOption);
  Vue.component("mr-popover", MrPopover);
  Vue.component("mr-radio", MrRadio);
  Vue.component("mr-radio-group", MrRadioGroup);
  Vue.component("mr-select", MrSelect);
  Vue.component("mr-switch", MrSwitch);
  Vue.component("mr-time-picker", MrTimePicker);
  Vue.component("mr-col", MrCol);
  Vue.component("mr-button-group", MrButtonGroup);
  Vue.component("mr-row", MrRow);
  Vue.component("mr-cascader", MrCascader);
  Vue.component("mr-transfer", MrTransfer);
};

export default {
  install
};
