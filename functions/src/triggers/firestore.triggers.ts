import { onDocumentWritten } from "firebase-functions/v2/firestore";

export const onDisciplinesWritten = () => onDocumentWritten(
    "users/{userId}/disciplines/{disciplineId}",
    async (event) => {
        const { userId, disciplineId } = event.params;
        const snapshot = event.data?.after;
        if (!snapshot || !snapshot.exists) return;
        const disciplines = snapshot.data();
        console.log(
            `Discipline written (user=${userId}, id=${disciplineId}):`,
            JSON.stringify(disciplines, null, 2)
        );
    }
);