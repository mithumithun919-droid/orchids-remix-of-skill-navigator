import { motion } from "framer-motion";
import { jobRoles, type JobRole } from "@/data/jobRoles";
import { Server, Monitor, Layers } from "lucide-react";

interface RoleSelectorProps {
  selectedRole: string | null;
  onSelectRole: (roleId: string) => void;
}

const icons: Record<string, React.ReactNode> = {
  backend: <Server className="h-6 w-6" />,
  frontend: <Monitor className="h-6 w-6" />,
  fullstack: <Layers className="h-6 w-6" />,
};

const RoleSelector = ({ selectedRole, onSelectRole }: RoleSelectorProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <h2 className="text-xl font-bold text-foreground mb-2">Select Target Role</h2>
      <p className="text-sm text-muted-foreground mb-6">Choose the role you're aiming for</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {jobRoles.map((role) => {
          const isSelected = selectedRole === role.id;
          return (
            <motion.button
              key={role.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectRole(role.id)}
              className={`relative flex flex-col items-start gap-3 rounded-xl border p-5 text-left transition-all duration-200 ${
                isSelected
                  ? "border-primary bg-primary/10 glow-primary"
                  : "border-border bg-card hover:border-primary/40 hover:bg-primary/5"
              }`}
            >
              <div className={`rounded-lg p-2 ${isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
                {icons[role.id]}
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{role.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{role.description}</p>
              </div>
              {isSelected && (
                <motion.div
                  layoutId="role-indicator"
                  className="absolute top-3 right-3 h-2.5 w-2.5 rounded-full bg-primary"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default RoleSelector;
