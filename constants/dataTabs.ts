import React from 'react';
import { 
  Mic, 
  Activity, 
  FileText, 
  Stethoscope, 
  Brain, 
  AlertCircle, 
  ClipboardCheck, 
  Pill, 
  Microscope, 
  FileSearch, 
  ListPlus 
} from './icons';

export type TabId = 
  | 'conversation' 
  | 'consultation_advice' 
  | 'exam_advice' 
  | 'physical_exam' 
  | 'treatment_advice' 
  | 'preliminary_diagnosis' 
  | 'diagnosis_basis' 
  | 'differential_diagnosis' 
  | 'exclusion_basis' 
  | 'check_basis' 
  | 'treatment_basis';

export interface TabDefinition {
  id: TabId;
  label: string;
  icon: React.ElementType;
}

export const TABS: TabDefinition[] = [
  { id: 'conversation', label: '实时对话', icon: Mic },
  { id: 'consultation_advice', label: '问诊建议', icon: FileText },
  { id: 'exam_advice', label: '查体建议', icon: Stethoscope },
  { id: 'physical_exam', label: '体格检查', icon: Activity },
  { id: 'treatment_advice', label: '治疗建议', icon: Pill },
  { id: 'preliminary_diagnosis', label: '初步诊断', icon: Brain },
  { id: 'diagnosis_basis', label: '诊断依据', icon: ClipboardCheck },
  { id: 'differential_diagnosis', label: '鉴别诊断', icon: FileSearch },
  { id: 'exclusion_basis', label: '排除依据', icon: AlertCircle },
  { id: 'check_basis', label: '检查依据', icon: Microscope },
  { id: 'treatment_basis', label: '治疗依据', icon: ListPlus },
];