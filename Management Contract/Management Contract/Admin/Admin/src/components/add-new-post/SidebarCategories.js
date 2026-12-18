import React, { useState } from "react";
import PropTypes from "prop-types";
import {
  Card,
  CardHeader,
  CardBody,
  ListGroup,
  ListGroupItem,
  Button,
  InputGroup,
  InputGroupAddon,
  FormRadio,
  FormInput
} from "shards-react";
import { t } from "../../i18n";

const SidebarCategories = ({ title, categories, selected, onSelect, onAdd, labelOf }) => {
  const [draft, setDraft] = useState("");

  const add = () => {
    const name = draft.trim();
    if (!name) return;
    onAdd(name);
    setDraft("");
  };

  return (
    <Card small className="mb-3">
      <CardHeader className="border-bottom">
        <h6 className="m-0">{title || t("create.categories")}</h6>
      </CardHeader>
      <CardBody className="p-0">
        <ListGroup flush>
          <ListGroupItem className="px-3 pb-2">
            {categories.map(name => (
              <FormRadio
                key={name}
                className="mb-1"
                name="template-category"
                checked={selected === name}
                onChange={() => onSelect(name)}
              >
                {labelOf(name)}
              </FormRadio>
            ))}
          </ListGroupItem>

          <ListGroupItem className="d-flex px-3">
            <InputGroup className="ml-auto">
              <FormInput
                placeholder={t("create.newCategory")}
                value={draft}
                onChange={e => setDraft(e.target.value)}
                onKeyDown={e => e.key === "Enter" && add()}
              />
              <InputGroupAddon type="append">
                <Button theme="white" className="px-2" onClick={add}>
                  {t("create.add")}
                </Button>
              </InputGroupAddon>
            </InputGroup>
          </ListGroupItem>
        </ListGroup>
      </CardBody>
    </Card>
  );
};

SidebarCategories.propTypes = {
  title: PropTypes.string,
  categories: PropTypes.arrayOf(PropTypes.string),
  selected: PropTypes.string,
  onSelect: PropTypes.func,
  onAdd: PropTypes.func
};

SidebarCategories.defaultProps = {
  title: "",
  categories: [],
  selected: "",
  onSelect: () => {},
  onAdd: () => {},
  labelOf: name => name
};

export default SidebarCategories;
