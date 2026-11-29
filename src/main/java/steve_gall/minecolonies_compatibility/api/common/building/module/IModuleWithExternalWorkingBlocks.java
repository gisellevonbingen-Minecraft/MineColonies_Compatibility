package steve_gall.minecolonies_compatibility.api.common.building.module;

import java.util.stream.Stream;

import org.jetbrains.annotations.NotNull;
import org.jetbrains.annotations.Nullable;

import com.minecolonies.api.colony.buildings.modules.IModuleWithExternalBlocks;

import net.minecraft.core.BlockPos;
import net.minecraft.world.level.LevelReader;
import net.minecraft.world.level.block.state.BlockState;
import steve_gall.minecolonies_compatibility.api.common.entity.pathfinding.AreaSearch;
import steve_gall.minecolonies_compatibility.api.common.entity.pathfinding.AreaSearch.SearchTask;

public interface IModuleWithExternalWorkingBlocks extends IModuleWithExternalBlocks
{
	default SearchTask createFindWorkingBlocksTask()
	{
		var building = this.getBuilding();
		var corners = building.getCorners();
		return AreaSearch.startCorners(building.getColony().getWorld(), corners.getA(), corners.getB(), this::isWorkingBlock);
	}

	/**
	 *
	 * @return true if finding path
	 */
	boolean requestFindWorkingBlocks();

	boolean addWorkingBlock(@Nullable BlockPos pos);

	boolean removeWorkingBlock(@Nullable BlockPos pos);

	boolean containsWorkingBlock(@Nullable BlockPos pos);

	@NotNull
	default Stream<BlockPos> getWorkingBlocks()
	{
		var level = this.getBuilding().getColony().getWorld();

		return this.getRegisteredBlocks().stream().filter(pos ->
		{
			var state = level.getBlockState(pos);

			if (this.isWorkingBlock(level, pos, state))
			{
				return true;
			}

			this.removeWorkingBlock(pos);
			return false;
		});
	}

	boolean isWorkingBlock(@NotNull LevelReader level, @NotNull BlockPos pos, @NotNull BlockState state);

	@NotNull
	default BlockPos getWalkingPosition(@NotNull BlockPos pos)
	{
		return pos;
	}

}
