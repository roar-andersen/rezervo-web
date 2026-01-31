import { RezervoClass } from "@/types/chain";
import { ClassConfig } from "@/types/config";

export function classConfigRecurrentId(classConfig: ClassConfig) {
    if (classConfig.specificDate) {
        return oneTimeClassId(
            classConfig.activityId,
            classConfig.specificDate,
            classConfig.startTime.hour,
            classConfig.startTime.minute,
        );
    }
    return recurrentClassId(
        classConfig.activityId,
        classConfig.weekday,
        classConfig.startTime.hour,
        classConfig.startTime.minute,
    );
}

export function classRecurrentId(_class: RezervoClass) {
    const { hour, minute, weekday } = _class.startTime;
    return recurrentClassId(_class.activity.id.toString(), (weekday + 6) % 7, hour, minute);
}

export function classOneTimeId(_class: RezervoClass) {
    const { hour, minute } = _class.startTime;
    const dateStr = _class.startTime.toISODate();
    if (!dateStr) return null;
    return oneTimeClassId(_class.activity.id.toString(), dateStr, hour, minute);
}

export function recurrentClassId(activityId: string, weekday: number, hour: number, minute: number) {
    return `${activityId}_${weekday}_${hour}_${minute}`;
}

export function oneTimeClassId(activityId: string, specificDate: string, hour: number, minute: number) {
    return `${activityId}_d${specificDate}_${hour}_${minute}`;
}
