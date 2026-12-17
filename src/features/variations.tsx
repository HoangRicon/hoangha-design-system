"use client";
import { brand } from "@/config";
import { useAnchoredMenu } from "@/ui/overlays/position";
import { useState, useEffect, useRef } from "react";
import {
  Alert,
  AlertTitle,
  Avatar as Face,
  AvatarGroup,
  Badge,
  Button as Action,
  ButtonGroup,
  Checkbox,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Fab,
  FormControlLabel,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Pagination,
  Rating,
  Snackbar,
  Switch,
  Tab,
  Tabs,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Collapse,
  Slide,
  Fade,
  Grow,
  Zoom,
  Typography,
} from "@mui/material";
import {
  Button,
  Icon,
  Field,
  ComboBox,
  SelectField,
  Tile,
  Progress,
  useToast,
} from "@/ui";
import { useTheme } from "@/ui/theme";
import { Example } from "./library";
import { avatar, members } from "./data";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const colors = [
  "primary",
  "secondary",
  "success",
  "error",
  "warning",
  "info",
] as const;
const sizes = ["small", "medium", "large"] as const;
const variants = ["contained", "outlined", "text"] as const;
const actions = ["Save", "Save as draft", "Duplicate"];
const tabs = ["Account", "Security", "Billing"];
function Groups() {
  const toast = useToast(),
    [value, set] = useState("left"),
    [formats, format] = useState(["bold"]),
    [anchor, show] = useState<HTMLElement | null>(null),
    [action, choose] = useState(actions[0]);
  const { menu } = useAnchoredMenu(anchor);
  return (
    <>
      <Example title="Basic button groups">
        {variants.map((v) => (
          <div key={v}>
            <ButtonGroup variant={v}>
              {["Day", "Week", "Month"].map((s) => (
                <Action key={s} onClick={() => toast(s)}>
                  {s}
                </Action>
              ))}
            </ButtonGroup>
          </div>
        ))}
      </Example>
      <Example title="Group sizes">
        {sizes.map((s) => (
          <div key={s}>
            <ButtonGroup size={s} variant="contained">
              {["One", "Two", "Three"].map((n) => (
                <Action key={n} onClick={() => toast(n)}>
                  {n}
                </Action>
              ))}
            </ButtonGroup>
          </div>
        ))}
      </Example>
      <Example title="Vertical & colors">
        <div className="row wrap">
          {colors.map((c) => (
            <ButtonGroup key={c} color={c} orientation="vertical" size="small">
              {["plus", "minus"].map((n) => (
                <Action key={n} aria-label={n} onClick={() => toast(n)}>
                  <Icon name={n} size={17} />
                </Action>
              ))}
            </ButtonGroup>
          ))}
        </div>
      </Example>
      <Example title="Split button">
        <div>
          <ButtonGroup variant="contained">
            <Action onClick={() => toast(action)}>{action}</Action>
            <Action
              aria-label="More actions"
              onClick={(e) => show(e.currentTarget)}
            >
              <Icon name="chevron-down" size={18} />
            </Action>
          </ButtonGroup>
        </div>
        <Menu
          {...menu}
          anchorEl={anchor}
          open={!!anchor}
          onClose={() => show(null)}
        >
          {actions.map((a) => (
            <MenuItem
              key={a}
              selected={action === a}
              onClick={() => {
                choose(a);
                show(null);
              }}
            >
              {a}
            </MenuItem>
          ))}
        </Menu>
      </Example>
      <Example title="Exclusive toggle">
        {sizes.map((s) => (
          <div key={s}>
            <ToggleButtonGroup
              color="primary"
              size={s}
              exclusive
              value={value}
              onChange={(_, v) => v && set(v)}
            >
              {["left", "middle", "right", "justify"].map((n) => (
                <ToggleButton key={n} aria-label={n} value={n}>
                  <Icon
                    name={n === "justify" ? "align-justify" : "align-" + n}
                    size={20}
                  />
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </div>
        ))}
      </Example>
      <Example title="Multiple & vertical toggles">
        <div className="row wrap">
          {(["horizontal", "vertical"] as const).map((o) => (
            <ToggleButtonGroup
              orientation={o}
              key={o}
              color="info"
              value={formats}
              onChange={(_, v) => format(v)}
            >
              {["bold", "italic", "underline"].map((n) => (
                <ToggleButton key={n} value={n} aria-label={n}>
                  <Icon name={n} />
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          ))}
        </div>
      </Example>
    </>
  );
}
function Buttons() {
  const toast = useToast();
  return (
    <>
      <Example title="Sizes & labels">
        {sizes.map((s, i) => (
          <div className="row wrap" key={s}>
            <Action
              size={s}
              onClick={() => toast(s)}
              variant="contained"
              startIcon={<Icon name="save" size={18} />}
            >
              Save
            </Action>
            <Action
              size={s}
              variant="outlined"
              color={colors[i + 1]}
              endIcon={<Icon name="send" size={18} />}
              onClick={() => toast(s)}
            >
              Send
            </Action>
          </div>
        ))}
      </Example>
      <Example title="Icon buttons">
        <div className="row wrap">
          {colors.map((c, i) => (
            <IconButton
              color={c}
              key={c}
              aria-label={c}
              onClick={() => toast(c)}
            >
              <Icon
                name={
                  ["home", "user", "check", "trash", "star", "info-circle"][i]
                }
              />
            </IconButton>
          ))}
        </div>
        <div className="row wrap">
          {sizes.map((s) => (
            <Action
              key={s}
              size={s}
              variant="contained"
              sx={{ borderRadius: 20 }}
              onClick={() => toast("Added")}
            >
              Add item
            </Action>
          ))}
        </div>
      </Example>
      <Example wide title="Floating action buttons">
        <div className="row wrap">
          {sizes.map((s, i) => (
            <Fab
              key={s}
              aria-label={"Add " + s}
              color={colors[i]}
              size={s}
              onClick={() => toast("Added")}
              sx={{ zIndex: 0 }}
            >
              <Icon name="plus" />
            </Fab>
          ))}
          <Fab
            variant="extended"
            color="primary"
            onClick={() => toast("Edited")}
            sx={{ gap: 1, zIndex: 0 }}
          >
            <Icon name="pencil" />
            Edit
          </Fab>
        </div>
      </Example>
    </>
  );
}
function Notices() {
  const [visible, set] = useState(true),
    toast = useToast();
  return (
    <>
      {(["standard", "outlined", "filled"] as const).map((v) => (
        <Example title={v.charAt(0).toUpperCase() + v.slice(1)} key={v}>
          {(["success", "info", "warning", "error"] as const).map(
            (severity, i) => (
              <Alert key={severity} variant={v} severity={severity}>
                {
                  [
                    "Payment received",
                    "Sync in progress",
                    "Your session expires soon",
                    "Could not save changes",
                  ][i]
                }
              </Alert>
            ),
          )}
        </Example>
      ))}
      <Example title="Description & actions">
        <Alert
          severity="info"
          action={
            <Action size="small" onClick={() => toast("Restored")}>
              Undo
            </Action>
          }
        >
          <AlertTitle>Archived</AlertTitle>Conversation moved to the archive.
        </Alert>
        {visible ? (
          <Alert onClose={() => set(false)} severity="success">
            Changes saved
          </Alert>
        ) : (
          <Action onClick={() => set(true)}>Restore alert</Action>
        )}
      </Example>
    </>
  );
}
function Faces() {
  return (
    <>
      <Example title="Shapes & icons">
        <div className="row wrap">
          {(["circular", "rounded", "square"] as const).map((v, i) => (
            <Face key={v} variant={v} src={avatar(i)} />
          ))}
          <Face sx={{ bgcolor: "primary.main" }}>
            <Icon name="user" />
          </Face>
          <Face variant="rounded" sx={{ bgcolor: "success.main" }}>
            <Icon name="check" />
          </Face>
        </div>
      </Example>
      <Example title="Status badge">
        <div className="row wrap">
          {colors.map((c, i) => (
            <Badge
              key={c}
              overlap="circular"
              variant="dot"
              color={c}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
              <Face src={avatar(i)} />
            </Badge>
          ))}
        </div>
      </Example>
      <Example wide title="Grouped avatars & tooltips">
        <div className="row between wrap">
          {[3, 5].map((n) => (
            <AvatarGroup
              key={n}
              max={n}
              sx={{
                "& .MuiAvatar-root": { transition: "transform .25s ease" },
                "& .MuiAvatar-root:hover": {
                  transform: "translateY(-6px)",
                  zIndex: 1,
                },
              }}
            >
              {members.map(([name], i) => (
                <Tooltip title={name} key={name}>
                  <Face alt={name} src={avatar(i)} />
                </Tooltip>
              ))}
            </AvatarGroup>
          ))}
        </div>
      </Example>
    </>
  );
}
function Badges() {
  const [count, set] = useState(5),
    [show, display] = useState(true);
  return (
    <>
      <Example title="Count & dot">
        <div className="badge-line">
          {colors.map((c, i) => (
            <Badge
              color={c}
              key={c}
              variant={i < 3 ? "standard" : "dot"}
              badgeContent={count}
              invisible={!show}
            >
              <Icon name={["bell", "envelope", "chat"][i % 3]} size={26} />
            </Badge>
          ))}
        </div>
        <div className="row wrap">
          <Button
            variant="tonal"
            onClick={() => set((n) => Math.max(0, n - 1))}
          >
            −
          </Button>
          {count}
          <Button variant="tonal" onClick={() => set((n) => n + 1)}>
            +
          </Button>
          <FormControlLabel
            label="Visible"
            control={
              <Switch
                checked={show}
                onChange={(e) => display(e.target.checked)}
              />
            }
          />
        </div>
      </Example>
      <Example title="Max value & placement">
        <div className="badge-line">
          {[9, 99, 999].map((n) => (
            <Badge key={n} color="primary" badgeContent={1200} max={n}>
              <Icon name="envelope" size={28} />
            </Badge>
          ))}
        </div>
        <div className="badge-line">
          {[0, 1, 2, 3].map((i) => (
            <Badge
              key={i}
              color={colors[i]}
              overlap="circular"
              badgeContent={i + 1}
              anchorOrigin={{
                horizontal: i % 2 ? "left" : "right",
                vertical: i < 2 ? "top" : "bottom",
              }}
            >
              <Face src={avatar(i)} />
            </Badge>
          ))}
        </div>
      </Example>
    </>
  );
}
function Chips() {
  const [list, set] = useState(["Design", "Web", "Mobile", "Research"]),
    [active, select] = useState(0);
  return (
    <>
      {(["filled", "outlined"] as const).map((v) => (
        <Example
          key={v}
          title={v === "filled" ? "Filled colors" : "Outlined colors"}
        >
          <div className="row wrap">
            {colors.map((c, i) => (
              <Chip
                key={c}
                label={c}
                color={c}
                variant={v}
                size={i % 2 ? "small" : "medium"}
              />
            ))}
          </div>
        </Example>
      ))}
      <Example title="Selectable, disabled & icons">
        <div className="row wrap">
          {["Design", "Engineering", "Support"].map((n, i) => (
            <Chip
              key={n}
              avatar={<Face src={avatar(i)} />}
              color={active === i ? "primary" : "default"}
              label={n}
              onClick={() => select(i)}
            />
          ))}
          <Chip disabled label="Disabled" />
          <Chip icon={<Icon name="star" size={18} />} label="Featured" />
        </div>
      </Example>
      <Example title="Removable chips">
        <div className="row wrap">
          {list.map((n) => (
            <Chip
              key={n}
              label={n}
              onDelete={() => set(list.filter((v) => v !== n))}
            />
          ))}
        </div>
        <div>
          <Button
            variant="text"
            onClick={() => set(["Design", "Web", "Mobile", "Research"])}
          >
            Reset
          </Button>
        </div>
      </Example>
    </>
  );
}
function Ratings() {
  const [value, set] = useState<number | null>(3.5),
    [hover, point] = useState(-1);
  return (
    <>
      <Example title="Basic & half ratings">
        <Rating
          value={value}
          onChange={(_, v) => set(v)}
          precision={0.5}
          name="half"
        />
        <Rating value={value} readOnly />
        <Rating disabled value={2} />
      </Example>
      <Example title="Sizes">
        {sizes.map((s) => (
          <Rating key={s} name={s} defaultValue={3} size={s} />
        ))}
      </Example>
      <Example title="Customized ratings">
        <Rating
          name="hearts"
          defaultValue={3}
          sx={{ color: "error.main" }}
          icon={<Icon name="bxs-heart" size={26} />}
          emptyIcon={<Icon name="heart" size={26} />}
        />
        <Rating name="ten" max={10} size="small" defaultValue={7} />
      </Example>
      <Example title="Hover feedback">
        <div className="row">
          <Rating
            name="hover"
            value={value}
            onChange={(_, v) => set(v)}
            precision={0.5}
            onChangeActive={(_, v) => point(v)}
          />
          <b>{hover < 0 ? (value ?? 0) : hover} / 5</b>
        </div>
      </Example>
    </>
  );
}
function ToastExamples() {
  const toast = useToast(),
    { t } = useTheme(),
    [busy, set] = useState(false);
  useEffect(() => {
    if (!busy) return;
    let completed = false;
    toast(t("Saving…", "Đang lưu…"), { busy: true, duration: 0 });
    const id = setTimeout(() => {
      completed = true;
      toast(t("Changes saved", "Đã lưu thay đổi"), { tone: "success" });
      set(false);
    }, 1450);
    return () => {
      clearTimeout(id);
      if (!completed) toast("");
    };
  }, [busy, toast]);
  return (
    <>
      <Example title={t("Async feedback", "Thông báo bất đồng bộ")}>
        <div className="row wrap">
          <Button loading={busy} onClick={() => set(true)}>
            {t("Save changes", "Lưu thay đổi")}
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              set(false);
              toast("");
            }}
          >
            {t("Dismiss", "Đóng")}
          </Button>
        </div>
        <small>
          {t(
            "The same message updates when the task completes.",
            "Thông báo tự cập nhật khi hoàn tất.",
          )}
        </small>
      </Example>
      <Example title={t("Content & transition", "Nội dung và chuyển động")}>
        <div className="row wrap">
          {["Multi-line", "Emoji", "Flip", "Persistent"].map((n, i) => (
            <Button
              key={n}
              variant="tonal"
              onClick={() =>
                toast(
                  [
                    "Version 2 is ready.\nReview the updated fields.",
                    "Welcome back 👋",
                    "Project archived",
                    "Click × to close",
                  ][i],
                  {
                    duration: i === 3 ? 0 : 3200,
                    effect: i === 2 ? "flip" : "fade",
                    tone: i === 1 ? "success" : "primary",
                  },
                )
              }
            >
              {n}
            </Button>
          ))}
        </div>
      </Example>
      <Example title={t("Positions", "Vị trí")} wide>
        <div className="row wrap">
          {(["top", "top-right", "bottom", "bottom-right"] as const).map(
            (position) => (
              <Button
                key={position}
                variant="outline"
                onClick={() =>
                  toast(t("Profile updated", "Đã cập nhật hồ sơ"), {
                    position,
                    tone: "success",
                  })
                }
              >
                {position}
              </Button>
            ),
          )}
        </div>
      </Example>
    </>
  );
}
function Snackbars() {
  const [queue, set] = useState<
      { id: number; text: string; position: number; type: number }[]
    >([]),
    counter = useRef(0);
  const current = queue[0];
  const names = [
    "Top left",
    "Top center",
    "Top right",
    "Bottom left",
    "Bottom center",
    "Bottom right",
  ];
  const put = (text: string, position = 3, type = 0) =>
    set((q) => [...q, { id: ++counter.current, text, position, type }]);
  const close = () => set((q) => q.slice(1));
  return (
    <>
      <Example title="Basic & consecutive">
        <div className="row wrap">
          <Button onClick={() => put("Changes saved")}>Save</Button>
          <Button
            variant="tonal"
            onClick={() => {
              put("Preparing export…");
              put("Export ready", 3, 1);
            }}
          >
            Queue two
          </Button>
          <Button variant="text" onClick={() => set([])}>
            Dismiss
          </Button>
        </div>
      </Example>
      <Example title="Alert snackbar">
        <div className="row wrap">
          {(["success", "info", "warning", "error"] as const).map((s, i) => (
            <Action
              variant="outlined"
              key={s}
              color={s}
              onClick={() =>
                put(
                  [
                    "Profile saved",
                    "Reminder scheduled",
                    "Almost full",
                    "Try again",
                  ][i],
                  5,
                  i + 1,
                )
              }
            >
              {s}
            </Action>
          ))}
        </div>
      </Example>
      <Example title="Placement">
        <div className="row wrap">
          {names.map((n, i) => (
            <Button key={n} variant="tonal" onClick={() => put(n, i)}>
              {n}
            </Button>
          ))}
        </div>
      </Example>
      <Example title="Transitions">
        <div className="row wrap">
          {["Grow", "Slide", "Fade", "Zoom"].map((s, i) => (
            <Button key={s} variant="outline" onClick={() => put(s, 4, 5 + i)}>
              {s}
            </Button>
          ))}
        </div>
      </Example>
      {current && (
        <Snackbar
          key={current.id}
          open
          autoHideDuration={2600}
          onClose={(_, reason) => {
            if (reason !== "clickaway") close();
          }}
          anchorOrigin={{
            vertical: current.position < 3 ? "top" : "bottom",
            horizontal: (["left", "center", "right"] as const)[
              current.position % 3
            ],
          }}
          slots={{
            transition: [Grow, Slide, Fade, Zoom][current.type - 5] ?? Grow,
          }}
          message={current.text}
          action={
            <Action size="small" onClick={close}>
              OK
            </Action>
          }
        >
          {current.type > 0 && current.type < 5 ? (
            <Alert
              onClose={close}
              variant="filled"
              severity={
                (["success", "info", "warning", "error"] as const)[
                  current.type - 1
                ]
              }
            >
              {current.text}
            </Alert>
          ) : undefined}
        </Snackbar>
      )}
    </>
  );
}

function Dialogs({ examples }: { examples: boolean }) {
  const { t } = useTheme(),
    [active, set] = useState(-1),
    toast = useToast(),
    [role, choose] = useState("Editor");
  const names = examples
    ? [
        "Add new card",
        "Edit user info",
        "Two-factor authentication",
        "Add address",
        "Share project",
        "Refer & earn",
        "Payment method",
        "Pricing",
        "Create app",
      ]
    : [
        "Basic",
        "Confirmation",
        "Form dialog",
        "Slide transition",
        "Full screen",
        "Large dialog",
        "Scrolling content",
        "Responsive dialog",
      ];
  const close = () => set(-1);
  return (
    <>
      <Example wide title={t("Dialog variants", "Biến thể hộp thoại")}>
        <div className="row wrap">
          {names.map((n, i) => (
            <Button variant="tonal" key={n} onClick={() => set(i)}>
              {n}
            </Button>
          ))}
        </div>
      </Example>
      <Dialog
        open={active >= 0}
        onClose={close}
        fullWidth
        fullScreen={!examples && active === 4}
        maxWidth={!examples && active === 5 ? "lg" : "sm"}
        slots={{ transition: !examples && active === 3 ? Slide : Fade }}
        sx={
          !examples && active === 7
            ? {
                "@media(max-width:600px)": {
                  "& .MuiDialog-paper": {
                    m: 0,
                    width: "100%",
                    maxHeight: "100%",
                    height: "100%",
                    borderRadius: 0,
                  },
                },
              }
            : undefined
        }
      >
        <DialogTitle>{names[active]}</DialogTitle>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            close();
            toast(t("Demo complete", "Đã xem thử"));
          }}
          style={{ overflow: "auto" }}
        >
          <DialogContent dividers className="stack">
            {examples ? (
              [
                <>
                  <Field label="Card holder" required />
                  <Field
                    label="Sample card number"
                    inputMode="numeric"
                    defaultValue="4242 4242 4242 4242"
                    readOnly
                  />
                  <Field label="Expiry" defaultValue="12/30" readOnly />
                </>,
                <>
                  <Field label="Name" defaultValue="Alex Morgan" />
                  <Field
                    label="Email"
                    type="email"
                    defaultValue="alex@example.com"
                  />
                </>,
                <>
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Authenticator app"
                  />
                  <Field label="Demo code" inputMode="numeric" maxLength={6} />
                </>,
                <>
                  <Field label="Street address" required />
                  <ComboBox
                    label="City"
                    options={["Hà Nội", "Đà Nẵng", "Hồ Chí Minh"]}
                  />
                </>,
                <>
                  <ComboBox
                    multiple
                    label="Contributors"
                    options={members.map((m) => m[0])}
                  />
                  <SelectField
                    label="Role"
                    value={role}
                    options={["Editor", "Viewer"]}
                    onChange={(e) => choose(e.target.value)}
                  />
                </>,
                <Field
                  label="Referral link"
                  readOnly
                  defaultValue={brand.inviteUrl}
                />,
                <SelectField
                  label="Method"
                  options={["Card", "Bank transfer", "Wallet"]}
                />,
                <SelectField
                  label="Plan"
                  options={["Free", "Team", "Enterprise"]}
                />,
                <>
                  <Field label="App name" required />
                  <SelectField
                    label="Framework"
                    options={["Next.js", "React", "Vue"]}
                  />
                </>,
              ][active]
            ) : active === 2 ? (
              <>
                <Field label="Email" required type="email" />
                <Field label="Message" multiline rows={3} />
              </>
            ) : active === 6 ? (
              Array.from({ length: 8 }, (_, i) => (
                <div key={i}>
                  <h3>Team {i + 1}</h3>
                  {members.map(([name, job]) => (
                    <p key={name}>
                      {name} · {job}
                    </p>
                  ))}
                </div>
              ))
            ) : (
              <p>
                {active === 1
                  ? t("Archive this project?", "Lưu trữ dự án này?")
                  : t(
                      "Press Escape or click outside to dismiss.",
                      "Bấm Esc hoặc bấm ra ngoài để đóng.",
                    )}
              </p>
            )}
          </DialogContent>
          <DialogActions>
            <Action onClick={close}>{t("Cancel", "Hủy")}</Action>
            <Action variant="contained" type="submit">
              {t("Confirm", "Xác nhận")}
            </Action>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}
function NavTabs({ mode }: { mode: string }) {
  const [active, set] = useState(0),
    vertical = mode === "Vertical";
  return (
    <Example title={mode}>
      <div className={vertical ? "row" : "stack"}>
        <Tabs
          value={active}
          onChange={(_, v) => set(v)}
          orientation={vertical ? "vertical" : "horizontal"}
          centered={mode === "Centered"}
          variant={
            mode === "Full width"
              ? "fullWidth"
              : mode === "Centered"
                ? "standard"
                : "scrollable"
          }
          textColor={mode === "Color" ? "secondary" : "primary"}
          indicatorColor={mode === "Color" ? "secondary" : "primary"}
          sx={{ minWidth: vertical ? 105 : 0, maxWidth: "100%" }}
        >
          {tabs.map((n, i) => (
            <Tab
              key={n}
              label={n}
              icon={
                mode === "Icons" ? (
                  <Icon name={["user", "lock-alt", "wallet"][i]} />
                ) : undefined
              }
              sx={{ minWidth: 0, px: 1.4, fontSize: 14 }}
            />
          ))}
        </Tabs>
        <p role="tabpanel">
          {
            [
              "Manage your personal profile.",
              "Protect your account and sign-in methods.",
              "Review payment details and recent invoices.",
            ][active]
          }
        </p>
      </div>
    </Example>
  );
}
function Lists() {
  const [on, set] = useState([0, 1]),
    [selected, choose] = useState(0),
    [open, toggle] = useState(true);
  return (
    <>
      {[
        "Selected & dense",
        "Checkboxes",
        "Switches",
        "Progress",
        "Nested",
        "Sticky subheader",
      ].map((mode, j) => (
        <Example title={mode} key={mode}>
          {j === 4 && (
            <Button variant="tonal" onClick={() => toggle(!open)}>
              Members
              <Icon name={open ? "chevron-up" : "chevron-down"} />
            </Button>
          )}
          <Collapse in={j !== 4 || open}>
            <List
              dense={j === 0}
              disablePadding
              sx={{ maxHeight: j === 5 ? 196 : undefined, overflow: "auto" }}
              subheader={
                j === 5 ? (
                  <ListItem
                    sx={{
                      position: "sticky",
                      top: 0,
                      zIndex: 1,
                      bgcolor: "background.paper",
                    }}
                  >
                    Team
                  </ListItem>
                ) : undefined
              }
            >
              {members.map(([name, job], i) => {
                const label = (
                  <ListItemText
                    primary={name}
                    secondary={j === 0 ? null : job}
                  />
                );
                const isOn = on.includes(i);
                return (
                  <ListItem key={name} disablePadding>
                    <ListItemButton
                      sx={{ gap: 1.5, px: 1 }}
                      selected={j === 0 && selected === i}
                      onClick={() => {
                        if (j === 1 || j === 2)
                          set(isOn ? on.filter((x) => x !== i) : [...on, i]);
                        else choose(i);
                      }}
                    >
                      <Face src={avatar(i)} sx={{ width: 32, height: 32 }} />
                      {label}
                      {j === 1 ? (
                        <Checkbox tabIndex={-1} checked={isOn} />
                      ) : j === 2 ? (
                        <Switch tabIndex={-1} checked={isOn} />
                      ) : j === 3 ? (
                        <Progress value={17 + i * 17} />
                      ) : null}
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
          </Collapse>
        </Example>
      ))}
    </>
  );
}
function Menus() {
  const [anchor, set] = useState<HTMLElement | null>(null),
    [xy, place] = useState<{ left: number; top: number } | null>(null),
    [selected, choose] = useState(0);
  const { menu } = useAnchoredMenu(anchor, 210);
  const close = () => {
    set(null);
    place(null);
  };
  return (
    <>
      <Example title="Icons & scrollable menu">
        <div>
          <Button onClick={(e) => set(e.currentTarget)}>
            {members[selected][0]}
            <Icon name="chevron-down" />
          </Button>
        </div>
      </Example>
      <Example title="Context menu">
        <button
          className="context-target"
          onClick={(e) => set(e.currentTarget)}
          onContextMenu={(e) => {
            e.preventDefault();
            place({ left: e.clientX, top: e.clientY });
          }}
        >
          Right-click or tap
        </button>
      </Example>
      <Menu
        anchorEl={anchor}
        {...(xy ? { anchorReference: "anchorPosition" as const } : menu)}
        anchorPosition={xy ?? undefined}
        onClose={close}
        open={!!(xy || anchor)}
      >
        {members.map(([name], i) => (
          <MenuItem
            key={name}
            selected={selected === i}
            onClick={() => {
              choose(i);
              close();
            }}
          >
            <Face src={avatar(i)} sx={{ width: 26, height: 26, mr: 1.5 }} />
            {name}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
function Pages() {
  const [page, set] = useState(1);
  return (
    <>
      {[
        "Basic",
        "Outlined",
        "Rounded",
        "First & last",
        "Large",
        "Small",
        "Disabled",
        "Ranges",
      ].map((name, i) => (
        <Example key={name} title={name}>
          <Pagination
            color={i % 2 ? "secondary" : "primary"}
            count={i === 7 ? 100 : 5}
            siblingCount={0}
            page={i === 7 ? undefined : page}
            onChange={(_, n) => i !== 7 && set(n)}
            size={i === 4 ? "large" : i === 5 ? "small" : "medium"}
            shape={i === 2 ? "rounded" : "circular"}
            variant={i === 1 ? "outlined" : "text"}
            showFirstButton={i === 3}
            showLastButton={i === 3}
            disabled={i === 6}
            sx={{ "& ul": { rowGap: 1 } }}
          />
        </Example>
      ))}
    </>
  );
}
function Accordions() {
  const [expanded, set] = useState<number | null>(0);
  return (
    <>
      {["Controlled", "Outlined", "Additional actions"].map((name, j) => (
        <Example title={name} key={name}>
          <div>
            {tabs.map((n, i) => (
              <Accordion
                key={n}
                elevation={j === 0 ? 1 : 0}
                variant={j === 1 ? "outlined" : "elevation"}
                disableGutters
                expanded={j === 0 ? i === expanded : undefined}
                onChange={(_, v) => j === 0 && set(v ? i : null)}
              >
                <AccordionSummary expandIcon={<Icon name="chevron-down" />}>
                  {n}
                </AccordionSummary>
                <AccordionDetails>
                  {j === 2 ? (
                    <FormControlLabel
                      label="Email notifications"
                      control={<Switch />}
                    />
                  ) : (
                    [
                      "Review profile information.",
                      "Manage active sessions.",
                      "View your subscription.",
                    ][i]
                  )}
                </AccordionDetails>
              </Accordion>
            ))}
          </div>
        </Example>
      ))}
    </>
  );
}
function Slides({ mode }: { mode: string }) {
  const [current, set] = useState(0),
    [playing, play] = useState(mode === "Auto switch"),
    [zoomed, zoom] = useState(false);
  const vertical = mode === "Vertical",
    many = ["Multiple", "Free mode", "Centered"].includes(mode);
  const [ref, api] = useKeenSlider<HTMLDivElement>({
    loop: true,
    vertical,
    mode: mode === "Free mode" ? "free" : "snap",
    slides: {
      perView: many ? 2.1 : 1,
      spacing: 12,
      origin: mode === "Centered" ? "center" : "auto",
    },
    slideChanged: (s) => set(s.track.details.rel),
    defaultAnimation: { duration: 520 },
  });
  useEffect(() => {
    if (
      !playing ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = setInterval(() => api.current?.next(), 3600);
    return () => clearInterval(timer);
  }, [playing, api]);
  const images = [1, 10, 11, 12];
  return (
    <Example title={mode}>
      <div
        ref={ref}
        className="keen-slider demo-slider"
        style={{ height: 214 }}
      >
        {images.map((i) => (
          <div className="keen-slider__slide" key={i}>
            <img
              alt={"Slide " + i}
              onDoubleClick={() => zoom(!zoomed)}
              style={{ transform: zoomed ? "scale(1.5)" : "none" }}
              src={"/images/photo-" + i + ".png"}
            />
          </div>
        ))}
      </div>
      <div className="row between">
        <IconButton aria-label="Previous" onClick={() => api.current?.prev()}>
          <Icon name="chevron-left" />
        </IconButton>
        {mode === "Thumbnails" ? (
          <div className="row">
            {images.map((n, i) => (
              <button key={n} onClick={() => api.current?.moveToIdx(i)}>
                <img
                  src={"/images/photo-" + n + ".png"}
                  style={{
                    opacity: current === i ? 1 : 0.5,
                    borderRadius: 4,
                    objectFit: "cover",
                  }}
                  alt={"Go to " + (i + 1)}
                  width={32}
                  height={25}
                />
              </button>
            ))}
          </div>
        ) : mode === "Auto switch" ? (
          <Button variant="text" onClick={() => play(!playing)}>
            {playing ? "Pause" : "Play"}
          </Button>
        ) : mode === "Zoom" ? (
          <Button variant="text" onClick={() => zoom(!zoomed)}>
            {zoomed ? "Reset" : "Zoom"}
          </Button>
        ) : (
          <small>{current + 1} / 4</small>
        )}
        <IconButton aria-label="Next" onClick={() => api.current?.next()}>
          <Icon name="chevron-right" />
        </IconButton>
      </div>
    </Example>
  );
}
export default function Variations({ slug }: { slug: string }) {
  switch (slug) {
    case "button-groups":
      return <Groups />;
    case "buttons":
      return <Buttons />;
    case "alerts":
      return <Notices />;
    case "avatars":
      return <Faces />;
    case "badges":
      return <Badges />;
    case "chips":
      return <Chips />;
    case "ratings":
      return <Ratings />;
    case "toasts":
      return <ToastExamples />;
    case "snackbar":
      return <Snackbars />;
    case "dialogs":
    case "dialog-examples":
      return <Dialogs examples={slug === "dialog-examples"} />;
    case "tabs":
      return (
        <>
          {["Icons", "Full width", "Centered", "Color", "Vertical"].map(
            (mode) => (
              <NavTabs key={mode} mode={mode} />
            ),
          )}
        </>
      );
    case "lists":
      return <Lists />;
    case "dropdowns":
      return <Menus />;
    case "pagination":
      return <Pages />;
    case "accordion":
      return <Accordions />;
    case "carousel":
      return (
        <>
          {[
            "Loop",
            "Multiple",
            "Centered",
            "Vertical",
            "Free mode",
            "Thumbnails",
            "Zoom",
            "Auto switch",
          ].map((mode) => (
            <Slides key={mode} mode={mode} />
          ))}
        </>
      );
    case "timeline":
      return (
        <>
          {["Filled", "Outlined", "Centered"].map((mode, j) => (
            <Example key={mode} title={mode} wide={j === 2}>
              <div className={"activity-rail " + mode}>
                {[
                  "Project created",
                  "Members joined",
                  "Invoice generated",
                  "Payment received",
                ].map((v, i) => (
                  <div key={v} className="row">
                    <Tile
                      icon={["folder", "group", "file", "check"][i]}
                      tone={i % 2 ? "success" : "primary"}
                      size={34}
                    />
                    <div>
                      <h3>{v}</h3>
                      <small>
                        {members[i][0]} · {i + 1}h
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </Example>
          ))}
        </>
      );
    case "tooltips":
      return (
        <Example title="Placement">
          <div className="row wrap">
            {(["top", "bottom", "left", "right"] as const).map((p) => (
              <Tooltip key={p} arrow title={"Tooltip · " + p} placement={p}>
                <Action variant="outlined">{p}</Action>
              </Tooltip>
            ))}
          </div>
        </Example>
      );
    case "typography":
      return (
        <>
          <Example title="Body & subtitle">
            {(
              [
                "body1",
                "body2",
                "subtitle1",
                "subtitle2",
                "caption",
                "overline",
              ] as const
            ).map((v) => (
              <Typography key={v} variant={v}>
                {v} · Public Sans
              </Typography>
            ))}
          </Example>
          <Example title="Text colors">
            {colors.map((c) => (
              <Typography key={c} color={c}>
                {c} · Public Sans
              </Typography>
            ))}
          </Example>
        </>
      );
    default:
      return null;
  }
}
