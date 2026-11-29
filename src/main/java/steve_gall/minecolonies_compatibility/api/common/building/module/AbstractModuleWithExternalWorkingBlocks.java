package steve_gall.minecolonies_compatibility.api.common.building.module;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.jetbrains.annotations.NotNull;
import org.jetbrains.annotations.Nullable;

import com.minecolonies.api.colony.IColony;
import com.minecolonies.api.colony.buildings.modules.AbstractBuildingModule;
import com.minecolonies.api.colony.buildings.modules.IPersistentModule;
import com.minecolonies.api.colony.buildings.modules.ITickingModule;
import com.minecolonies.api.entity.citizen.AbstractEntityCitizen;
import com.minecolonies.api.util.BlockPosUtil;

import net.minecraft.core.BlockPos;
import net.minecraft.core.HolderLookup;
import net.minecraft.nbt.CompoundTag;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.state.BlockState;
import steve_gall.minecolonies_compatibility.api.common.entity.pathfinding.AreaSearch;
import steve_gall.minecolonies_compatibility.core.common.MineColoniesCompatibility;

public abstract class AbstractModuleWithExternalWorkingBlocks extends AbstractBuildingModule implements IModuleWithExternalWorkingBlocks, ITickingModule, IPersistentModule
{
	public static final String TAG_REGISTERED_POSITIONS = MineColoniesCompatibility.rl("registered_positions").toString();

	private final Set<BlockPos> workingPositions = new HashSet<>();
	private final AreaSearch workingBlockSearch = new AreaSearch();

	public AbstractModuleWithExternalWorkingBlocks()
	{

	}

	@Override
	public void deserializeNBT(HolderLookup.Provider provider, CompoundTag compound)
	{
		this.workingPositions.clear();
		this.workingPositions.addAll(BlockPosUtil.readPosListFromNBT(compound, TAG_REGISTERED_POSITIONS));
	}

	@Override
	public void serializeNBT(HolderLookup.Provider provider, CompoundTag compound)
	{
		BlockPosUtil.writePosListToNBT(compound, TAG_REGISTERED_POSITIONS, new ArrayList<>(this.workingPositions));
	}

	@Override
	public boolean requestFindWorkingBlocks()
	{
		return this.workingBlockSearch.request(this::createFindWorkingBlocksTask, this::applyFindWorkingBlocksResult);
	}

	protected void applyFindWorkingBlocksResult(Iterable<BlockPos> positions)
	{
		for (var pos : positions)
		{
			if (this.workingPositions.add(pos))
			{
				this.onWorkingBlockAdded(pos);
			}

		}

		this.markDirty();
	}

	protected void cancelWorkingBlockSearch()
	{
		this.workingBlockSearch.cancel();
	}

	@Override
	public void onColonyTick(@NotNull IColony colony)
	{
		this.requestFindWorkingBlocks();
	}

	@Nullable
	protected AbstractEntityCitizen getPathFindingCitizen()
	{
		return null;
	}

	@Override
	public void onBlockPlacedInBuilding(@NotNull BlockState blockState, @NotNull BlockPos pos, @NotNull Level level)
	{
		this.addWorkingBlock(pos);
	}

	@Override
	public boolean addWorkingBlock(@NotNull BlockPos pos)
	{
		var level = this.building.getColony().getWorld();
		var state = level.getBlockState(pos);

		if (this.isWorkingBlock(level, pos, state) && this.workingPositions.add(pos))
		{
			this.onWorkingBlockAdded(pos);
			this.markDirty();
			return true;
		}

		return false;
	}

	protected void onWorkingBlockAdded(@NotNull BlockPos pos)
	{

	}

	@Override
	public boolean removeWorkingBlock(@Nullable BlockPos pos)
	{
		if (this.workingPositions.remove(pos))
		{
			this.onWorkingBlockRemoved(pos);
			this.markDirty();
			return true;
		}

		return false;
	}

	protected void onWorkingBlockRemoved(@Nullable BlockPos pos)
	{

	}

	@Override
	public boolean containsWorkingBlock(@Nullable BlockPos pos)
	{
		return this.workingPositions.contains(pos);
	}

	@Override
	public List<BlockPos> getRegisteredBlocks()
	{
		return new ArrayList<>(this.workingPositions);
	}

}
