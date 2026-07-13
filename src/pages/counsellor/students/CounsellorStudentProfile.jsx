import MainLayout from "../../../layouts/MainLayout";
import StudentWorkspace from "../../../components/counsellor/studentWorkspace/StudentWorkspace";

const CounsellorStudentProfile = () => {

  const student = {
    id: "ST001",
    name: "Aarav Sharma",
    country: "Canada",
    university: "University of Toronto",
    intake: "Sep 2027",
    stage: "Application"
  };

  return (
    <MainLayout role="counsellor">
      <StudentWorkspace student={student} />
    </MainLayout>
  );
};

export default CounsellorStudentProfile;