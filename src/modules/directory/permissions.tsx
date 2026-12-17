"use client";
import { Card, Switch } from "@/ui";
import { useStored } from "@/ui/theme";
export function Permissions() {
  const [rules, set] = useStored("permissions", [
    [true, true, true],
    [true, true, false],
    [true, false, false],
  ]);
  return (
    <Card className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Role</th>
            <th>Read</th>
            <th>Write</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {["Admin", "Editor", "Viewer"].map((role, i) => (
            <tr key={role}>
              <td>{role}</td>
              {rules[i].map((v, j) => (
                <td key={j}>
                  <Switch
                    label={role + " " + ["Read", "Write", "Delete"][j]}
                    checked={v}
                    onCheckedChange={(checked) =>
                      set(
                        rules.map((row, r) =>
                          i === r
                            ? row.map((b, c) => (j === c ? checked : b))
                            : row,
                        ),
                      )
                    }
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
