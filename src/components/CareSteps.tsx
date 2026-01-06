import { Box, Card, CardContent, Typography, Stepper, Step, StepLabel, StepContent, Paper } from '@mui/material';
import {
  Delete as DeleteIcon,
  WaterDrop as WaterIcon,
  Lightbulb as LightIcon,
  Monitor as MonitorIcon,
  ContentCut as PruneIcon,
  LocalCafe as TeaIcon,
  CleaningServices as CleanIcon,
  Grass as SoilIcon,
  BugReport as BacteriaIcon,
  Science as PeroxideIcon,
  Air as WindIcon,
  LocalDrink as MilkIcon,
  AutoFixHigh as SprayIcon,
  LocalFlorist as OilIcon,
  Restaurant as SpiceIcon,
  Water as DrainIcon,
} from '@mui/icons-material';
import { diseaseDatabase, type TreatmentStep } from '../utils/diseaseData';
import type { Disease } from '../types';

interface CareStepsProps {
  disease: Disease;
}

const iconMap: Record<string, React.ReactElement> = {
  delete: <DeleteIcon />,
  spray: <SprayIcon />,
  oil: <OilIcon />,
  wind: <WindIcon />,
  water: <WaterIcon />,
  milk: <MilkIcon />,
  light: <LightIcon />,
  monitor: <MonitorIcon />,
  prune: <PruneIcon />,
  spice: <SpiceIcon />,
  drain: <DrainIcon />,
  tea: <TeaIcon />,
  clean: <CleanIcon />,
  soil: <SoilIcon />,
  bacteria: <BacteriaIcon />,
  peroxide: <PeroxideIcon />,
};

function getIcon(iconName: string) {
  return iconMap[iconName.toLowerCase()] || <SprayIcon />;
}

export default function CareSteps({ disease }: CareStepsProps) {
  const diseaseInfo = diseaseDatabase[disease.name];

  if (!diseaseInfo) {
    return (
      <Card>
        <CardContent>
          <Typography variant="body1" color="text.secondary">
            Treatment information not available for this condition.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Treatment Plan
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Follow these organic treatment steps to help your plant recover:
        </Typography>

        <Stepper orientation="vertical">
          {diseaseInfo.treatmentSteps.map((step: TreatmentStep) => (
            <Step key={step.step} active={true}>
              <StepLabel
                StepIconComponent={() => (
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      bgcolor: 'primary.main',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                    }}
                  >
                    {step.step}
                  </Box>
                )}
              >
                <Typography variant="subtitle1" fontWeight="medium">
                  {step.title}
                </Typography>
              </StepLabel>
              <StepContent>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    bgcolor: 'grey.50',
                    borderRadius: 2,
                    display: 'flex',
                    gap: 2,
                    alignItems: 'flex-start',
                  }}
                >
                  <Box sx={{ color: 'primary.main', mt: 0.5 }}>
                    {getIcon(step.icon)}
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {step.description}
                  </Typography>
                </Paper>
              </StepContent>
            </Step>
          ))}
        </Stepper>

        {diseaseInfo.prevention && diseaseInfo.prevention.length > 0 && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Prevention Tips
            </Typography>
            <Box component="ul" sx={{ pl: 2, m: 0 }}>
              {diseaseInfo.prevention.map((tip, index) => (
                <Typography
                  key={index}
                  component="li"
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  {tip}
                </Typography>
              ))}
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

