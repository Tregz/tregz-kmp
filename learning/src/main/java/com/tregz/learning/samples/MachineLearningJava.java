package com.tregz.learning.samples;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

public class MachineLearningJava {

    // Actions functions pool per Codewars spec
    public static final List<Function<Integer, Integer>> ACTIONS = Arrays.asList(
        x -> x + 1,
        x -> 0,
        x -> x % 2,
        x -> x / 2,
        x -> x * 100
    );

    // Map storing the confirmed correct action index for each command (cmd -> actionIndex)
    private final Map<Integer, Integer> learnedActions = new HashMap<>();

    // Map storing the current trial action index for each command (cmd -> actionIndex)
    private final Map<Integer, Integer> trialActions = new HashMap<>();

    private int lastCommand;
    private int lastActionIndex;

    public int command(int cmd, int num) {
        this.lastCommand = cmd;

        if (learnedActions.containsKey(cmd)) {
            this.lastActionIndex = learnedActions.get(cmd);
        } else {
            this.lastActionIndex = trialActions.getOrDefault(cmd, 0);
        }

        return ACTIONS.get(this.lastActionIndex).apply(num);
    }

    public void response(boolean result) {
        if (result) {
            learnedActions.put(lastCommand, lastActionIndex);
        } else {
            learnedActions.remove(lastCommand);
            int nextAction = (lastActionIndex + 1) % ACTIONS.size();
            trialActions.put(lastCommand, nextAction);
        }
    }

    /**
     * Helper entry point compatible with ChallengeEngine reflection.
     * Takes input format "train:cmd,num,expectedTarget" or "eval:cmd,num"
     */
    public String solve(String input) {
        try {
            String[] parts = input.split(":");
            if (parts.length < 2) return "Invalid input";
            
            String mode = parts[0].trim();
            String[] args = parts[1].split(",");

            if ("train".equals(mode)) {
                int cmd = Integer.parseInt(args[0].trim());
                int num = Integer.parseInt(args[1].trim());
                int targetIndex = Integer.parseInt(args[2].trim());
                
                int output = command(cmd, num);
                boolean isCorrect = ACTIONS.get(targetIndex).apply(num) == output;
                response(isCorrect);
                return String.valueOf(output);
            } else if ("eval".equals(mode)) {
                int cmd = Integer.parseInt(args[0].trim());
                int num = Integer.parseInt(args[1].trim());
                return String.valueOf(command(cmd, num));
            }
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
        return "Invalid mode";
    }
}
