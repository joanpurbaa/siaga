import { useState } from 'react';
import {
  CURRENT_PACKAGE,
  MOCK_ANNOUNCEMENTS,
  MOCK_FAMILY_GROUP,
  MOCK_OFFICER,
  MOCK_POINTS,
  MOCK_SUBMISSIONS,
} from '@/data/mock';

/**
 * Hook data terpusat untuk alur Warga & Petugas (nantinya dihubungkan ke store/kripto di src/data/).
 */
export function useSiagaData() {
  const [hasFamilyGroup, setHasFamilyGroup] = useState(true);
  const [officerActive, setOfficerActive] = useState(true);
  const [points] = useState(MOCK_POINTS);
  const [announcements] = useState(MOCK_ANNOUNCEMENTS);
  const [pkg] = useState(CURRENT_PACKAGE);
  const [familyGroup, setFamilyGroup] = useState(MOCK_FAMILY_GROUP);
  const [officer] = useState(MOCK_OFFICER);
  const [submissions, setSubmissions] = useState(MOCK_SUBMISSIONS);

  const primaryShelter =
    points.find((p) => p.id === 'gor-saparua') ?? points[0];

  return {
    points,
    primaryShelter,
    announcements,
    pkg,
    hasFamilyGroup,
    setHasFamilyGroup,
    familyGroup,
    setFamilyGroup,
    officerActive,
    setOfficerActive,
    officer,
    submissions,
    setSubmissions,
  };
}
