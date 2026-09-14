package com.tregz.learning.samples;

import java.util.HashMap;
import java.util.Map;

public class TwoSumJava {
    public String solve(String input) {
        try {
            // Expected input format: "[2,7,11,15], 9"
            int lastCommaIndex = input.lastIndexOf(",");
            if (lastCommaIndex == -1) return "[]";
            
            String numsStr = input.substring(0, lastCommaIndex).trim().replace("[", "").replace("]", "");
            int target = Integer.parseInt(input.substring(lastCommaIndex + 1).trim());
            
            String[] numParts = numsStr.split(",");
            int[] nums = new int[numParts.length];
            for (int i = 0; i < numParts.length; i++) {
                nums[i] = Integer.parseInt(numParts[i].trim());
            }

            Map<Integer, Integer> map = new HashMap<>();
            for (int i = 0; i < nums.length; i++) {
                int complement = target - nums[i];
                if (map.containsKey(complement)) {
                    return "[" + map.get(complement) + "," + i + "]";
                }
                map.put(nums[i], i);
            }
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
        return "[]";
    }
}
