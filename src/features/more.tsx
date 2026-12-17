"use client";
import { brand } from "@/config";
import { useState } from "react";
import {
  AppBar,
  Toolbar,
  BottomNavigation,
  BottomNavigationAction,
  Backdrop,
  CircularProgress,
  IconButton,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  Breadcrumbs,
  Divider,
  Paper,
} from "@mui/material";
import { SimpleTreeView } from "@mui/x-tree-view/SimpleTreeView";
import { TreeItem } from "@mui/x-tree-view/TreeItem";
import Link from "next/link";
import { Button, Icon, useToast } from "@/ui";
import { Example } from "./library";
export default function More() {
  const [tab, switchTab] = useState(0),
    [open, set] = useState(false),
    toast = useToast();
  return (
    <div className="examples">
      <Example title="App bar">
        <AppBar position="static" sx={{ borderRadius: 1 }}>
          <Toolbar variant="dense">
            <IconButton
              color="inherit"
              aria-label="Menu"
              onClick={() => toast("Menu")}
            >
              <Icon name="menu" />
            </IconButton>
            <span className="grow">{brand.name}</span>
            <Link style={{ color: "inherit" }} href="/login">
              Login
            </Link>
          </Toolbar>
        </AppBar>
      </Example>
      <Example title="Bottom navigation">
        <BottomNavigation
          showLabels
          value={tab}
          onChange={(_, i) => switchTab(i)}
        >
          {["Recent", "Saved", "Nearby"].map((s, i) => (
            <BottomNavigationAction
              key={s}
              label={s}
              icon={<Icon name={["time", "heart", "map"][i]} />}
              sx={{ minWidth: 0 }}
            />
          ))}
        </BottomNavigation>
        <small>
          {["Recently opened", "Your favorites", "Places around you"][tab]}
        </small>
      </Example>
      <Example title="Breadcrumbs & dividers">
        <Breadcrumbs separator="›">
          <Link href="/">Home</Link>
          <Link href="/design-system">Library</Link>
          <span>More</span>
        </Breadcrumbs>
        <Divider>or</Divider>
        <div className="row wrap">
          <Link href="/drawer">Drawer</Link>
          <Divider orientation="vertical" flexItem />
          <Link href="/tooltips">Popovers</Link>
          <Divider orientation="vertical" flexItem />
          <Link href="/loading">Skeletons</Link>
        </div>
      </Example>
      <Example title="Backdrop">
        <div>
          <Button onClick={() => set(true)}>Show backdrop</Button>
        </div>
        <Backdrop
          open={open}
          onClick={() => set(false)}
          onKeyDown={(e) => e.key === "Escape" && set(false)}
          sx={{ zIndex: 1400, color: "white" }}
        >
          <Button onClick={() => set(false)}>
            <CircularProgress color="inherit" size={20} /> Close
          </Button>
        </Backdrop>
      </Example>
      <Example title="Speed dial">
        <div style={{ height: 225, position: "relative" }}>
          <SpeedDial
            ariaLabel="Quick actions"
            sx={{ position: "absolute", right: 12, bottom: 12, zIndex: 1 }}
            icon={<SpeedDialIcon />}
          >
            {["Copy", "Print", "Save"].map((s) => (
              <SpeedDialAction
                key={s}
                icon={
                  <Icon name={s === "Print" ? "printer" : s.toLowerCase()} />
                }
                slotProps={{ tooltip: { title: s } }}
                onClick={() => toast(s)}
              />
            ))}
          </SpeedDial>
        </div>
      </Example>
      <Example title="Tree view">
        <SimpleTreeView
          defaultExpandedItems={["root", "inputs"]}
          multiSelect
          checkboxSelection
        >
          <TreeItem itemId="root" label="Design System">
            <TreeItem itemId="inputs" label="Form controls">
              {["Text Field", "Select", "Autocomplete"].map((n) => (
                <TreeItem key={n} itemId={n} label={n} />
              ))}
            </TreeItem>
            <TreeItem itemId="foundation" label="Foundation">
              <TreeItem itemId="colors" label="Colors" />
              <TreeItem itemId="type" label="Typography" />
            </TreeItem>
          </TreeItem>
        </SimpleTreeView>
      </Example>
      <Example title="Paper & elevation" wide>
        <div className="row wrap">
          {[0, 1, 3, 6, 12].map((z) => (
            <Paper key={z} className="pad" elevation={z}>
              Z{z}
            </Paper>
          ))}
        </div>
      </Example>
    </div>
  );
}
